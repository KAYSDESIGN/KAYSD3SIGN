const{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
// node rendu.js planche w t1 t2 ...   |   node rendu.js film i n
(async()=>{const[mode,...a]=process.argv.slice(2);const ty={'.js':'text/javascript','.html':'text/html','.json':'application/json'};
const s=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':ty[path.extname(f)]||'text/plain'});r.end(d||'')})}).listen(0,'127.0.0.1');await new Promise(r=>s.on('listening',r));
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage();p.on('console',m=>m.type()=='error'&&console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
const w=mode=='film'?1080:+a[0];await p.goto(`http://127.0.0.1:${s.address().port}/index.html?w=${w}`);await p.waitForFunction('window.ready',null,{timeout:60000});
const list=mode=='film'?Array.from({length:319},(_,i)=>i).filter(i=>i%+a[1]==+a[0]).map(i=>[i/24,`images/${String(i).padStart(4,'0')}.jpg`]):a.slice(1).map((t,i)=>[+t,`essai_${process.env.P||''}${String(i).padStart(2,'0')}.jpg`]);
for(const[t,f]of list){if(mode=='film'&&fs.existsSync(f))continue;const u=await p.evaluate(t=>frame(t),t);fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'))}
await b.close();s.close()})()
