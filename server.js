import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {networkInterfaces} from 'node:os';

const root=fileURLToPath(new URL('.',import.meta.url));
const port=Number(process.env.PORT)||8773;
const lan=process.argv.find(arg=>arg.startsWith('--lan='))?.slice(6);
if(lan && !Object.values(networkInterfaces()).flat().some(iface=>iface.family==='IPv4' && !iface.internal && iface.address===lan)){
  throw new Error('Choose a local network adapter IPv4 address for --lan.');
}
const host=lan||'127.0.0.1';
const pages=new Set(['index.html','styles.css','city/index.html','city/quarter.css','city/build/quarter.js','assets/environments/abandoned-city-street.glb']);
const modules=new Set('avatar cables character eno-avatar eno-bind-poses eno-equipment eno-palette equipment main motion retarget scene transport watch'.split(' ').map(name=>name+'.js'));
function isPreviewFile(path){
  if(pages.has(path)||modules.has(path))return true;
  if(!path.split('/').every(part=>/^[\w-][\w. -]*$/.test(part)))return false;
  if(/^(vendor|scene-assets|motion-assets|watch-assets)\//.test(path))return /\.(js|bin|png|webp|woff2|css|json|svg)$/i.test(path);
  return /^assets\/(eno3d-assembled\.glb|inh3nu-material-preview\.glb|quaternius-ual\.glb|(?:eno3d|inh3nu)-portrait\.webp|motionsmith\.json|motionsmith\/[\w-]+\.glb|eno-colors\/[\w-]+\.(?:webp|json))$/.test(path);
}
const types={'.glb':'model/gltf-binary','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.md':'text/plain; charset=utf-8','.txt':'text/plain; charset=utf-8','.bin':'application/octet-stream'};
const server=createServer(async(req,res)=>{
  try{
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'}).end();return;}
    const url=new URL(req.url,'http://localhost');
    const path=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname);
    if(lan && !isPreviewFile(path.slice(1))){res.writeHead(404).end();return;}
    const local=resolve(root,'.'+path);
    if(!local.startsWith(root.endsWith(sep)?root:root+sep)){res.writeHead(403).end();return;}
    const info=await stat(local);
    if(!info.isFile()){res.writeHead(404).end();return;}
    res.writeHead(200,{'Content-Type':types[extname(local)]||'application/octet-stream','Content-Length':info.size,'X-Content-Type-Options':'nosniff'});
    if(req.method==='HEAD')res.end();
    else createReadStream(local).on('error',()=>res.destroy()).pipe(res);
  }catch(error){res.writeHead(error instanceof URIError?400:404).end();}
});
server.on('error',error=>{
  if(error.code==='EADDRINUSE' && process.argv.includes('--open')){
    server.listen(0,host);return;
  }
  console.error(error.message);process.exitCode=1;
});
server.on('listening',()=>{
  const entry=process.argv.includes('--city')?'/city/index.html':'';
  const url='http://'+host+':'+server.address().port+entry;
  console.log('EndfieldHUD Loadout   '+url);
  if(process.argv.includes('--open')&&process.platform==='win32'){
    const browser=spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{detached:true,stdio:'ignore'});
    browser.on('error',error=>console.warn('Open the URL manually:',error.message));
    browser.unref();
  }
});
server.listen(port,host);
