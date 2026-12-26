# Red Carpet – strojno čitljivi CSV (NN 132/2026)

Aktualni URL: `https://redcarpet.hr/cjenik/aktualni.csv` (izravni HTTP GET).
CSV je jedini format koji ova izmjena tehnički usklađuje. Postojeći HTML, PDF,
XML i izvorna arhiva 16.11.2026. nisu promijenjeni.

- Četiri stupca: naziv usluge s jedinicom obračuna, maloprodajna cijena EUR,
  status posebnog oblika prodaje (da/ne), bazna cijena EUR.
- UTF-8 bez BOM-a, točka-zarez, decimalni zarez, CRLF.
- MBO 98619934: FINA Info.BIZ, potvrđeno podudaranje naziva i adrese obrta.
- Zajednički cjenik za sva mjesta pružanja usluga (terenski rad, iste javne
  cijene); potvrditi taj opseg prije objave.
- Naziv datoteke: `98619934_ZA_SVA_PRODAJNA_MJESTA_USLUGE_0001_GGGGMMDD_SSMM.csv`.
  Stabilni URL ostaje isti; naziv preuzimanja šalje Content-Disposition,
  dok datirana kopija postoji pod stvarnim nazivom u /cjenik/arhiva/csv/.
- Izvorni iznosi baznih cijena preuzeti bez promjene; nisu neovisno
  potvrđeni računima/cjenikom na referentni datum 10.09.2026.
- Buduće verzije čuvaju se bez automatskog brisanja (najmanje 15 dana
  od zamjene). SHA-256 sprječava slučajno prepisivanje izvora arhive.

## Prva odobrena produkcijska objava

1. Potvrditi povijesne bazne cijene i opseg zajedničkog cjenika.
2. U src/data/cjenik-csv.json upisati vremensku oznaku stvarnog termina
   objave u lokalnom vremenu Europe/Zagreb, GGGGMMDD_SSMM; ne koristiti
   datum commita, niti proizvoljno vrijeme iz prošlosti. Nacrt koristi
   naziv NACRT i Cloudflare main build je blokiran dok vrijednost nije upisana.
3. Promjene cijena planirati i objaviti dovoljno rano da produkcijski
   dohvat bude dostupan najkasnije do 11:00 na dan promjene. Provjeriti
   vrijeme dovršetka deploya i uskladiti oznaku s evidencijom objave.
4. Izvršiti `node tests/cjenik-csv-check.mjs`, build i provjeru produkcije
   nakon odobrenja:
   `curl -fsSI https://redcarpet.hr/cjenik/aktualni.csv`
   i `curl -fsS https://redcarpet.hr/cjenik/aktualni.csv`.
   Provjeriti status 200, Content-Type, Content-Disposition, da nema
   izazova prijave/CAPTCHA i da prethodna arhivska datoteka ostaje dostupna.
   Ako Cloudflare sigurnosna pravila blokiraju automatizirani dohvat,
   treba ciljano prilagoditi pravila samo za javne cijene.

## Buduća izmjena

- Stari izvor nikada ne prepisivati; dodati datirani izvorni CSV s istim
  internim stupcima, SHA-256 i novim brojem pohrane u manifest.
- Svaka objava zadržava sve prethodne zapise. Build automatski generira
  aktualni CSV, datirane CSV arhive i zaglavlja.
- Ostale javne formate pri stvarnoj promjeni iznosa uskladiti zasebno ili
  ukloniti iz aktualnih preuzimanja; ovaj zahvat namjerno ih ne mijenja.
- Test koristi samo privremene sintetičke datume i cijene; oni se ne objavljuju.

## Pravna napomena

Pravilnik NN 132/2026-1584 temelji se na Zakonu o zaštiti potrošača.
HOK u uputama od 17.11.2026. obvezu veže uz pružanje usluga potrošačima.
Za strogo B2B poslovanje obveza stoga vjerojatno nije primjenjiva; ako
obrt pruža usluge građanima kao potrošačima, situacija se mijenja.
Dobrovoljna tehnička usklađenost nije pravna potvrda cijelog obrta.

Izvori:
- https://narodne-novine.nn.hr/clanci/sluzbeni/2026_11_132_1584.html
- https://narodne-novine.nn.hr/clanci/sluzbeni/2026_11_132_1583.html
- https://www.hok.hr/sites/default/files/article-docs/2026-11/Upute%20za%20objavu%20cjenika%20robe%20i%20usluga%2017.%2011.%202026..pdf
- https://infobiz.fina.hr/subjekt/feria-obrt-za-usluge-vl-igor-stazic-opatija-nova-cesta-24a/MBO-98619934
