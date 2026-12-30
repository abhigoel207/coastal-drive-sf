const fs=require('fs'),z=require('zlib');
const parts=fs.readdirSync('.').filter(x=>x.startsWith('game-')&&x.endsWith('.part')).sort();
if(parts.length!==6)throw Error('Missing game files');
const html=z.gunzipSync(Buffer.concat(parts.map(p=>fs.readFileSync(p)))).toString('utf8').replaceAll('Coastal Drive','Electro Car').replaceAll('COASTAL DRIVE','ELECTRO CAR');
fs.mkdirSync('site',{recursive:true});
fs.writeFileSync('site/index.html',html);
