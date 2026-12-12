import sharp from 'sharp';
const dir = 'public/media/izvedeni-radovi/dubinsko-ciscenje-tepisona-konferencijske-dvorane-hotel-zagreb/';
const input = dir + 'hotel-zagreb-konferencijske-dvorane-tepison-01.webp';
const { width, height } = await sharp(input).metadata();
const cropHeight = Math.round(width * 381 / 672);
const top = Math.round(height * 365 / 1440);
await sharp(input).extract({left:0,top,width,height:cropHeight}).webp({quality:85}).toFile(dir + 'hotel-zagreb-konferencijske-dvorane-tepison-crop-05.webp');
