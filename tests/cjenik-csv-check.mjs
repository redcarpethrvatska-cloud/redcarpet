import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm, mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { manifest, convertCsv, generatePriceCsv, csvFilename, archiveCsv, stableCsv } from '../src/lib/cjenik-csv.mjs';

const tmp=await mkdtemp(join(tmpdir(),'redcarpet-csv-'));
const fixture=structuredClone(manifest);
fixture.versions=[{...fixture.versions[0],publishedAt:null}];
const source=fixture.versions[0].source;
const original=await readFile(join('public',source));
const expectedRows=original.toString('utf8').trim().split(/\r?\n/).slice(1).map(row=>{
  const [,name,unit,price,base,,promo]=row.split(';');
  return [name+' ('+unit+')',price,promo,base].join(';');
});
const converted=convertCsv(original.toString('utf8'));
assert.deepEqual(converted.trim().split('\r\n').slice(1),expectedRows);
assert.equal(expectedRows.length,10);
assert.throws(()=>convertCsv(original.toString('utf8').replace('0,50;0,50','0,50;')));
await assert.rejects(generatePriceCsv({outDir:join(tmp,'blocked'),publicDir:'public',config:fixture,production:true}),/vremenska oznaka/);
const draftOut=join(tmp,'draft');
await generatePriceCsv({outDir:draftOut,publicDir:'public',config:fixture});
assert.equal(await readFile(join(draftOut,stableCsv),'utf8'),converted);
assert.match(await readFile(join(draftOut,'_headers'),'utf8'),/NACRT\.csv/);
// Synthetic release times are used ONLY in temporary test directories.
const config=structuredClone(fixture);
config.versions[0].publishedAt='20270102_1000';
const pub=join(tmp,'public');
await mkdir(join(pub,source,'..'),{recursive:true});
await writeFile(join(pub,source),original);
const secondSource='cjenik/arhiva/2027-01-03/cjenik.csv';
const secondBytes=Buffer.from(original.toString('utf8').replace('0,50;0,50','0,60;0,50'),'utf8');
await mkdir(join(pub,secondSource,'..'),{recursive:true});
await writeFile(join(pub,secondSource),secondBytes);
config.versions.push({number:'0002',publishedAt:'20270103_1000',source:secondSource,sha256:createHash('sha256').update(secondBytes).digest('hex')});
const out=join(tmp,'release');
await generatePriceCsv({outDir:out,publicDir:pub,config,production:true});
assert.equal(await readFile(join(out,archiveCsv(config.versions[0],config)),'utf8'),converted);
const latest=await readFile(join(out,stableCsv),'utf8');
assert.match(latest,/Troškovi puta \(km\);0,60;ne;0,50/);
assert.equal(await readFile(join(out,archiveCsv(config.versions[1],config)),'utf8'),latest);
const rules=await readFile(join(out,'_headers'),'utf8');
assert.ok(rules.includes(csvFilename(config.versions[1],config)));
assert.ok(rules.includes('Cache-Control: no-store'));
const server=createServer(async (req,res)=>{
  try {
    const body=await readFile(join(out,req.url));
    res.writeHead(200,{'Content-Type':'text/csv; charset=utf-8'});
    res.end(body);
  } catch {res.writeHead(404);res.end();}
});
try {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  for (const [path,body] of [[stableCsv,latest],[archiveCsv(config.versions[0],config),converted]]) {
    const response=await fetch(base+path,{headers:{'User-Agent':'RedCarpetPriceChecker/1.0'}});
    assert.equal(response.status,200);
    assert.equal(response.headers.get('content-type'),'text/csv; charset=utf-8');
    assert.equal(await response.text(),body);
  }
  console.log('PASS: 10 original prices/base prices, UTF-8, semicolon, validation, stable URL, name, two archived versions, unauthenticated HTTP GET.');
} finally { await new Promise(resolve=>server.close(resolve)); await rm(tmp,{recursive:true,force:true}); }
