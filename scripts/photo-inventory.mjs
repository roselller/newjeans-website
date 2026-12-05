import fs from 'node:fs'; import sharp from 'sharp';
const src=fs.readFileSync('src/data/assetIndex.ts','utf8');
const body=src.slice(src.indexOf('ASSET_GROUPS = {')+15,src.indexOf('} as const')+1);
let G; try{G=JSON.parse(body)}catch(e){console.log('parse fail',e.message.slice(0,80));process.exit()}
const want=process.argv.slice(2);
for(const [g,list] of Object.entries(G)){
  if(want.length? !want.includes(g): false){continue}
  const imgs=list.filter(x=>/\.(webp|png|jpg)$/.test(x.url));
  if(!want.length){console.log(g,imgs.length);continue}
  for(const x of imgs.slice(0,40)){try{const m=await sharp('public'+x.url).metadata();console.log(g,x.name,m.width+'x'+m.height)}catch{console.log(g,x.name,'ERR')}}
}
