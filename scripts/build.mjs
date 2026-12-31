import {readFile,readdir,mkdir,writeFile,rm} from 'node:fs/promises';
const web=new URL('../web/',import.meta.url),dst=new URL('../dist/',import.meta.url);
const mime={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',png:'image/png',jpg:'image/jpeg'};
const assets={};
for(const f of ['index.html','style.css','app.js','admin.html','admin.css','admin.js','assets/envelope.jpg','assets/seal.png','assets/monogram.png','assets/wedding-01.jpg','assets/paper.jpg','assets/decor3.png','assets/rings.png','assets/decor4.png','assets/wedding-02.jpg','assets/wedding-04.jpg','assets/texture.jpg','assets/wedding-03.jpg']){
 const buf=await readFile(new URL(f,web));assets['/'+f]=[mime[f.split('.').at(-1)],buf.toString('base64')];
}
await rm(dst,{recursive:true,force:true});await mkdir(new URL('server/',dst),{recursive:true});await writeFile(new URL('server/index.js',dst),'const ASSETS='+JSON.stringify(assets)+';\n'+await readFile(new URL('../worker/index.js',import.meta.url),'utf8'));
await mkdir(new URL('.openai/',dst),{recursive:true});await writeFile(new URL('.openai/hosting.json',dst),await readFile(new URL('../.openai/hosting.json',import.meta.url)));
console.log('Built Worker with '+Object.keys(assets).length+' assets');
