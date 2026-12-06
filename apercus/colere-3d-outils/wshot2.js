const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const p = await b.newPage({viewport:{width:1202,height:1440}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await p.goto('http://localhost:8799/walk3d.html?w=1202&h=1440'+(process.argv[3]||'')); await p.waitForFunction(()=>window.ready,null,{timeout:30000});
  const n=+process.argv[2]||8; const OPTS=JSON.parse(process.env.OPTS||'{}');
  for (let i=0;i<n;i++){ await p.evaluate(([f,o])=>window.pose(f,o),[i/n,OPTS]); await p.screenshot({path:`w/f${i}.png`,omitBackground:true}); }
  console.log('errs',errs); await b.close();
})();
