import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'a/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'a/environments/RoomEnvironment.js';
const q=new URLSearchParams(location.search),W=+(q.get('w')||1080),H=W*16/9;
const env=await (await fetch('voix.json')).json();
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new T.Scene();S.background=new T.Color('#dcc9a8');
S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.42;
const cam=new T.PerspectiveCamera(35,9/16,.1,60);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const M=(c,r=.75,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,...o});
const soft=c=>M(c,.9,{sheen:.7,sheenRoughness:.5,sheenColor:new T.Color(c).lerp(new T.Color('#fff'),.5)});
const add=(p,g,m,x=0,y=0,z=0,s)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);if(s)o.scale.set(...s);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const sph=(r=1)=>new T.SphereGeometry(r,48,32),cyl=(a,b,h,n=40)=>new T.CylinderGeometry(a,b,h,n),box=(x,y,z,r=.04)=>new RB(x,y,z,5,r);
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
// lumières
const sun=new T.DirectionalLight('#ffd9a0',3.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:25});sun.position.set(-4,6.5,6);sun.target.position.set(0,1,-1.5);S.add(sun,sun.target);
const rim=new T.PointLight('#ffb36b',9,7);rim.position.set(2.1,2.4,-2);S.add(rim);
// pièce
const paper=tex(512,512,(c,w,h)=>{c.fillStyle='#8fae97';c.fillRect(0,0,w,h);c.fillStyle='#9dbaa3';for(let i=0;i<8;i++)c.fillRect(i*64,0,30,h);c.fillStyle='#e9d9ae';for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.beginPath();c.arc(i*64+47,j*64+(i%2)*32+16,4,0,7);c.fill()}});
paper.wrapS=paper.wrapT=T.RepeatWrapping;paper.repeat.set(5,2.5);
const wallM=M('#fff',.95,{map:paper});
// mur percé pour la fenêtre
const wx=1.35,wy=2.55,ww=.62,wh=.8;
{const sh=new T.Shape([[-6,0],[6,0],[6,6],[-6,6]].map(p=>new T.Vector2(...p)));sh.holes.push(new T.Path([[wx-ww,wy-wh],[wx-ww,wy+wh],[wx+ww,wy+wh],[wx+ww,wy-wh]].map(p=>new T.Vector2(...p))));
const g=new T.ShapeGeometry(sh),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/12+.5,p.getY(i)/6);const m=add(S,g,wallM,0,0,-3);m.castShadow=false}
add(S,box(12,.9,.08),M('#f3e6cb',.7),0,.45,-2.97);add(S,box(12,.08,.14),M('#e3cfa6',.7),0,.92,-2.95);
for(let i=-9;i<10;i++)add(S,box(.03,.75,.03,.01),M('#dcc8a0',.8),i*.6,.47,-2.92);
const wood=tex(1024,1024,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=['#b77f4c','#c08a56','#ad7644','#ba8450'][i%4];c.fillRect(i*128,0,128,h);c.strokeStyle='#8a5a3055';for(let k=0;k<7;k++){c.beginPath();const x=i*128+10+rnd()*108;c.moveTo(x,0);c.bezierCurveTo(x+14,h/3,x-14,h/1.5,x,h);c.stroke()}c.fillStyle='#7b4f2a';c.fillRect(i*128,0,4,h);c.fillRect(i*128,rnd()*h,128,4)}});
wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(4,4);const fl=add(S,new T.PlaneGeometry(14,14),M('#fff',.55,{map:wood}));fl.rotation.x=-Math.PI/2;
add(S,cyl(1.5,1.5,.04,64),soft('#d9694a'),-1.9,.02,-.6);add(S,cyl(1.25,1.25,.05,64),soft('#f3dfb4'),-1.9,.022,-.6);add(S,cyl(1,1,.06,64),soft('#d9694a'),-1.9,.024,-.6);
// fenêtre et ciel
const skyM=new T.ShaderMaterial({uniforms:{a:{value:new T.Color()},b:{value:new T.Color()},s:{value:new T.Vector2()}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec2 v;uniform vec3 a,b;uniform vec2 s;float c(vec2 p,vec2 o,float r){return smoothstep(r,r*.75,length((p-o)*vec2(.8,1.4)));}void main(){vec3 k=mix(a,b,v.y);vec2 d=(v-s)*vec2(3.,3.);float l=length(d);k+=vec3(1.,.8,.4)*exp(-l*4.)*.7;k=mix(k,vec3(1.,.93,.6),smoothstep(.27,.25,l));float o=s.x*.35;float m=max(max(c(v,vec2(.2+o,.68),.09),c(v,vec2(.27+o,.7),.12)),max(c(v,vec2(.35+o,.68),.08),c(v,vec2(.6+o,.52),.08)));k=mix(k,vec3(1.),m*.85);float hi=.3+.05*sin(v.x*9.);k=mix(k,mix(vec3(.25,.42,.2),vec3(.45,.65,.3),v.y*3.),smoothstep(hi+.005,hi,v.y));gl_FragColor=vec4(k,1.);}'});
add(S,new T.PlaneGeometry(3,3),skyM,wx,wy,-3.6).castShadow=false;
{const m=M('#fbf3e0',.5);for(const s of[-1,1]){add(S,box(.1,wh*2+.2,.16),m,wx+s*ww,wy,-2.95);add(S,box(ww*2+.2,.1,.16),m,wx,wy+s*wh,-2.95)}add(S,box(.05,wh*2,.08,.02),m,wx,wy,-2.97);add(S,box(ww*2,.05,.08,.02),m,wx,wy+.15,-2.97);add(S,box(ww*2+.4,.08,.3),m,wx,wy-wh-.03,-2.88);
const cg=new T.PlaneGeometry(.5,2.1,40,20),p=cg.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*50)*.05);cg.computeVertexNormals();
const cm=soft('#d98a3d');cm.side=T.DoubleSide;for(const s of[-1,1])add(S,cg,cm,wx+s*.82,wy-.05,-2.75);add(S,cyl(.03,.03,2.4),M('#7b4f2a',.5),wx,wy+1.04,-2.75).rotation.z=Math.PI/2}
// lit
const bed=G(S,0,0,0),wd=M('#9a6233',.5);
add(bed,box(2.1,1.7,.16,.08),wd,-.15,.85,-2.75);add(bed,box(2,.35,3.1),wd,-.15,.38,-1.2);for(const x of[-1.05,.75])add(bed,sph(.1),wd,x,1.72,-2.75);
add(bed,box(1.95,.35,3,.15),soft('#f7efdf'),-.15,.68,-1.2);
const pil=add(bed,box(1.5,.75,.4,.19),soft('#fffaf0'),-.15,1.15,-2.42);pil.rotation.x=-.25;
const quilt=tex(1024,1024,(c,w)=>{const k=['#3f7f8c','#f2d9a0','#e07a4f','#6fa79a'];for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=k[(i+j*3)%4];c.fillRect(i*128,j*128,128,128);c.strokeStyle='#fff8';c.lineWidth=3;c.setLineDash([12,9]);c.strokeRect(i*128+9,j*128+9,110,110)}});
const dg=new T.PlaneGeometry(2.5,2.6,90,90);{const p=dg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),e=sm(.92,1.25,Math.abs(x)),f=sm(-1.06,-1.3,y),b=.3*Math.exp(-x*x*2.6)*sm(-1.1,.7,y);
p.setXYZ(i,x*(1-.12*e),.93+b-.55*e-.55*f+.018*Math.sin(x*11+y*3)+.02*Math.sin(y*9-x*4),-y);dg.attributes.uv.setY(i,dg.attributes.uv.getY(i)-.3*f)}dg.computeVertexNormals()}
quilt.wrapS=quilt.wrapT=T.RepeatWrapping;const dm=soft('#fff');dm.map=quilt;dm.side=T.DoubleSide;const duv=add(bed,dg,dm,-.15,0,-.7);
const fold=add(bed,new T.CapsuleGeometry(.1,1.75,12,24),soft('#fffaf0'),-.15,1.12,-2.02);fold.rotation.z=Math.PI/2;fold.scale.set(1,1,1.2);
{const g=fold.geometry,p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)+.27*Math.exp(-y*y*2.6))}g.computeVertexNormals()}
// chevet, lampe, réveil
add(S,box(.75,.08,.65),wd,1.35,.84,-2.45);add(S,box(.65,.4,.55),wd,1.35,.62,-2.45);add(S,sph(.04),M('#e8bf5a',.3,{metalness:.8}),1.35,.62,-2.15);for(const x of[1.1,1.6])add(S,cyl(.04,.03,.45),wd,x,.22,-2.3);
const clk=G(S,1.3,.88,-2.25),red=M('#d8412f',.25,{clearcoat:1}),gold=M('#f0c35a',.25,{metalness:.85});
const face=tex(512,512,(c)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,512,512);c.fillStyle='#33261d';c.font='bold 62px Inter';c.textAlign='center';c.textBaseline='middle';for(let i=1;i<13;i++){const a=i*Math.PI/6;c.fillText(i,256+Math.sin(a)*190,256-Math.cos(a)*190)}});
{const b=add(clk,cyl(.27,.27,.16,64),red,0,.33,0);b.rotation.x=Math.PI/2;add(clk,new T.CircleGeometry(.235,64),M('#fff',.5,{map:face}),0,.33,.085);add(clk,new T.TorusGeometry(.25,.025,16,64),gold,0,.33,.08);
for(const s of[-1,1]){const l=add(clk,cyl(.03,.02,.14),gold,s*.15,.06,0);l.rotation.z=s*.4;const w=add(clk,new T.SphereGeometry(.12,32,16,0,7,0,Math.PI/2),gold,s*.15,.6,0);w.rotation.z=-s*.5}}
const ham=add(clk,box(.03,.16,.03,.01),gold,0,.66,0);
const hand=(l,w)=>{const g=G(clk,0,.33,.1);add(g,box(w,l,.015,.007),M('#2b211a',.4),0,l/2-.02,0);return g},hh=hand(.12,.028),mh=hand(.19,.018);add(clk,sph(.02),red,0,.33,.11);
// calendrier
const cal=G(S,-1.95,2.5,-2.93);add(cal,box(1.25,1.45,.06),M('#fffaf0',.8,{}),0,0,0);
add(cal,new T.PlaneGeometry(1.18,1.38),M('#fff',.85,{map:tex(944,1104,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#d8412f';c.fillRect(0,0,w,330);c.textAlign='center';c.fillStyle='#fff';c.font='900 200px Inter';c.fillText('SAMEDI',w/2,240);c.fillStyle='#33261d';c.font='900 640px Inter';c.fillText('14',w/2-15,950)})}),0,0,.04);
for(const s of[-.35,.35])add(cal,new T.TorusGeometry(.06,.014,10,24),gold,s,.72,.03);
// déco
{const p=G(S,-3.1,0,-2.4);add(p,cyl(.26,.2,.45),M('#c9603d',.8),0,.23,0);for(let i=0;i<14;i++){const l=add(p,sph(1),M('#4f8a4b',.6),0,0,0,[.09,.42,.025]);const a=i*2.4;l.position.set(Math.cos(a)*.2,.8+(i%4)*.13,Math.sin(a)*.2);l.rotation.set(Math.sin(a)*.6,a,-Math.cos(a)*.6)}}
{const f=G(S,-.35,2.75,-2.94);add(f,box(.75,.6,.06),wd);add(f,new T.PlaneGeometry(.62,.47),M('#fff',.8,{map:tex(310,235,(c,w,h)=>{c.fillStyle='#f3dfb4';c.fillRect(0,0,w,h);c.fillStyle='#e07a4f';c.beginPath();c.arc(210,90,38,0,7);c.fill();c.fillStyle='#3f7f8c';c.beginPath();c.moveTo(0,h);c.lineTo(100,80);c.lineTo(190,h);c.fill();c.fillStyle='#6fa79a';c.beginPath();c.moveTo(110,h);c.lineTo(220,130);c.lineTo(310,h);c.fill()})}),0,0,.04)}
// NORBERT
const N=G(S),B=G(N,0,.78,0);
const skin=soft('#f6d9b0'),brown=soft('#7a4a2c');
add(B,sph(),brown,0,0,-.05,[.62,.72,.55]);add(B,sph(),skin,0,-.08,.12,[.53,.62,.47]);add(B,sph(),skin,0,.17,.17,[.5,.42,.42]);
const spG=new T.ConeGeometry(.062,.34,10);spG.translate(0,.13,0);{const c=[],p=spG.attributes.position,a=new T.Color('#5a3219'),b=new T.Color('#f0c68b');for(let i=0;i<p.count;i++){const k=a.clone().lerp(b,sm(.0,.3,p.getY(i)));c.push(k.r,k.g,k.b)}spG.setAttribute('color',new T.Float32BufferAttribute(c,3))}
const dirs=[];for(let i=0;i<620;i++){const y=1-2*(i+.5)/620,r=Math.sqrt(1-y*y),a=i*2.39996;const d=new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r);if(d.y>-.72&&d.y<.76&&!(d.y>.55&&d.z>-.05)&&d.z<.18+.42*Math.max(0,d.y)*(d.y>.55?1:.5))dirs.push([d,rnd()])}
const sp=new T.InstancedMesh(spG,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.6}),dirs.length);sp.castShadow=sp.receiveShadow=true;sp.frustumCulled=false;B.add(sp);
const O=new T.Object3D(),UP=new T.Vector3(0,1,0);
function spikes(k,t){dirs.forEach(([d,r],i)=>{O.position.set(d.x*.6,d.y*.7,d.z*.53-.05);const n=d.clone();n.y-=mix(.75,-.15,k);n.z-=mix(.45,0,k);n.x+=.05*Math.sin(t*9+r*9)*k;n.normalize();O.quaternion.setFromUnitVectors(UP,n);O.scale.set(1,mix(.95,1.55,k)*(.85+r*.3),1);O.updateMatrix();sp.setMatrixAt(i,O.matrix)});sp.instanceMatrix.needsUpdate=true}
for(const s of[-1,1]){const e=add(B,sph(),brown,s*.47,.42,.06,[.13,.14,.07]);add(B,sph(),M('#eb9d84',.9),s*.47,.42,.11,[.08,.09,.04])}
const eyes=[],lids=[],brows=[];
for(const s of[-1,1]){const g=G(B,s*.195,.24,.47);g.rotation.y=s*.16;add(g,sph(.175),M('#fffdf8',.12,{clearcoat:1}),0,0,0,[1,1.12,.8]);
const esc=G(g);esc.scale.set(1,1.12,.8);const piv=G(esc);const ir=add(piv,sph(.09),M('#2f8f7d',.2,{clearcoat:1}),0,0,.15,[1,1,.35]);const pu=add(piv,sph(.055),M('#0d0a08',.1,{clearcoat:1}),0,0,.17,[1,1,.3]);const hl=add(piv,sph(.021),new T.MeshBasicMaterial({color:'#fff'}),.03,.035,.184);hl.castShadow=false;
const lm=skin.clone();lm.color.set('#e8bf90');lm.side=T.DoubleSide;const lid=add(g,new T.SphereGeometry(.187,40,20,0,Math.PI*2,0,Math.PI/2),lm,0,0,0,[1,1.12,.86]);
{const l=add(lid,new T.TorusGeometry(.187,.009,8,48,Math.PI),brown);l.rotation.x=Math.PI/2}eyes.push({g,piv,pu,ir,hl});lids.push(lid);const br=add(B,new T.CapsuleGeometry(.026,.16,8,16),brown,s*.2,.49,.41);brows.push(br)}
const chk=M('#f0917a',.9,{transparent:true,opacity:.75});for(const s of[-1,1])add(B,sph(),chk,s*.35,.03,.455,[.09,.065,.04]).rotation.y=s*.6;
add(B,sph(),skin,0,.06,.6,[.15,.12,.16]);add(B,sph(.075),M('#1c1310',.12,{clearcoat:1}),0,.11,.75,[1.15,.9,.9]);
const mou=G(B,0,-.115,.575);mou.rotation.x=.25;const mo=add(mou,sph(),M('#5d1d1c',.6),0,0,0,[.1,.05,.04]);const ton=add(mou,sph(),M('#e87a72',.5),0,-.03,.012,[.06,.025,.035]);
const arms=[],pads=[];for(const s of[-1,1]){const g=G(B,s*.47,-.08,.2);add(g,sph(.1),skin);const seg=add(g,new T.CapsuleGeometry(.085,.26,10,24),skin,0,-.17,0);const h=add(g,sph(.115),skin,0,-.36,0);arms.push({g,seg,h,s})}
const legs=[];for(const s of[-1,1]){const g=G(N,s*.24,.22,.08);add(g,new T.CapsuleGeometry(.1,.1,8,20),skin,0,-.04,0);add(g,sph(),brown,0,-.14,.09,[.14,.085,.2]);legs.push(g)}
// bonnet
const cap=G(B,0,.6,-.02);cap.rotation.set(-.12,0,-.12);const cy=soft('#f2b233'),cw=soft('#fff6e2');
{const b=add(cap,new T.TorusGeometry(.33,.085,20,60),cw);b.rotation.x=Math.PI/2;add(cap,new T.SphereGeometry(.34,48,24,0,7,0,Math.PI/2),cy,0,.02,0,[1,.75,1])}
const tail=[];for(let i=0;i<16;i++)tail.push(add(cap,sph(1),i%4>1?cw:cy));const pom=add(cap,sph(.115),cw);
function capTail(a){let x=0,y=.14,an=.35+a;for(let i=0;i<16;i++){const r=mix(.27,.07,i/15);tail[i].position.set(x,y,0);tail[i].scale.setScalar(r);x+=Math.sin(an)*.058;y+=Math.cos(an)*.058;an+=.15}pom.position.set(x+.03,y-.05,0)}
// accessoires
const tie=G(B,0,-.27,.585);tie.rotation.x=.16;const tm=soft('#c8322b');{const k=add(tie,box(.1,.09,.06,.02),tm);const s=new T.Shape([[-.035,0],[.035,0],[.085,-.27],[0,-.36],[-.085,-.27]].map(p=>new T.Vector2(...p)));add(tie,new T.ExtrudeGeometry(s,{depth:.03,bevelSize:.012,bevelThickness:.01}),tm,0,-.03,0)}
const brush=G(S);add(brush,box(.4,.035,.03,.012),M('#38a3c9',.3),.15,0,0);add(brush,box(.1,.05,.03,.01),M('#fff',.7),-.03,.035,0);
const foam=G(B,0,-.1,.62);for(const[x,y,r]of[[-.07,0,.045],[0,-.03,.05],[.07,0,.045],[.03,.03,.035]])add(foam,sph(r),M('#fff',.6),x,y,0);
const puffs=[];for(let i=0;i<14;i++)puffs.push(add(S,sph(1),new T.MeshStandardMaterial({color:'#f6ead0',transparent:true,opacity:.8})));
const Zt=tex(256,256,c=>{c.font='900 220px Inter';c.textAlign='center';c.textBaseline='middle';c.lineWidth=26;c.lineJoin='round';c.strokeStyle='#33507a';c.strokeText('Z',128,136);c.fillStyle='#fff';c.fillText('Z',128,136)});
const zs=[0,1,2,3].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:Zt,transparent:true,depthTest:false}));S.add(s);return s});
const at=(p,l,f=35)=>{cam.position.set(...p);cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(...l)};
const hit=(t,a,d=.3)=>t<a?0:Math.exp(-(t-a)/d)*Math.sin((t-a)*22);
function lid(k){lids.forEach(l=>l.rotation.x=mix(-1.25,1.45,k))} // 0 ouvert 1 fermé
function arm(i,rx,rz,len=1){const a=arms[i];a.g.rotation.set(rx,0,a.s*rz);a.seg.scale.y=len;a.seg.position.y=-.17*len;a.h.position.y=-.17*len-.19*len}
function tm2(m){mh.rotation.z=-(m%60)/60*Math.PI*2;hh.rotation.z=-m/720*Math.PI*2}
const CUT=[0,3.3,5.3,7.3,9.3,11.5,13.3];
const SUB=[[.0,2.75,"Allez, juste 5 minutes…"],[3.4,5.2,"5 minutes plus tard…"],[5.55,7.2,"11 h 47 ?!"],[7.45,9.25,"Je suis en retard !"],[10.05,11.45,"On est… samedi."],[12.05,12.88,"Bonne nuit."]];
function pose(t){
 const shot=CUT.findIndex((c,i)=>t>=c&&t<CUT[i+1]),v=env[Math.min(env.length-1,Math.round(t*24))]||0;
 N.position.set(-.15,.72,-2);N.rotation.set(0,0,0);N.scale.set(1,1,1);B.rotation.set(0,0,0);B.scale.set(1,1,1);B.position.y=.78;legs.forEach(l=>{l.rotation.set(0,0,0);l.visible=shot==3||shot==4});
 let look=[0,0],sk=.1,pup=1,L=0,ct=.05*Math.sin(t*3),br=[0,0],mouth=v,ring=false;arm(0,-.5,.5);arm(1,-.5,.5);duv.visible=true;fold.visible=false;
 tie.visible=foam.visible=brush.visible=shot==3||shot==4;tie.rotation.z=0;zs.forEach(z=>z.visible=false);puffs.forEach(p=>p.visible=false);
 let dawn=1;tm2(420);
 if(shot==0){dawn=0;ring=t<2.42;at([.36,2.1,5.0-.38*t],[.36,1.75,-2.2],35);
  const j=cl(1-t/.42),jy=t<.42?.75*(1-Math.pow(1-j,2)):0;N.position.y+=jy;const w=sm(.45,.95,t);sk=mix(1,.15,w);pup=mix(.55,1,w);L=mix(0,.5,w);br=[mix(.06,-.02,w),mix(.25,-.2,w)];look=[mix(0,.25,w),0];if(t<.42)mouth=.9;arm(0,mix(-2.6,-.4,sm(.1,.6,t)),.6);arm(1,mix(-2.6,-.4,sm(.1,.6,t)),.6);B.scale.y=1+.12*hit(t,.42);ct=-.6*j+.3*hit(t,.42);
  {const e=sm(.62,.82,t)*(1-sm(1.85,2.02,t));for(const i of[0,1])arm(i,mix(arms[i].g.rotation.x,-.35,e),mix(.6,2.72,e),mix(1,1.15,e));const j=sm(.5,.8,t)*(1-sm(2.0,2.1,t));B.rotation.z=.13*Math.sin(t*9)*j;B.rotation.y=.2*Math.sin(t*6.3)*j;B.position.y+=.025*Math.sin(t*40)*j;L=mix(L,.8,e*(.5+.5*Math.sin(t*8)));ct+=.35*Math.sin(t*9-1)*j}const up=sm(2.05,2.27,t),dn=sm(2.32,2.42,t);if(t>2.05){const ln=mix(1,2.55,up)*(t>2.6?mix(1,.5,sm(2.6,2.9,t)):1);arm(1,-.25,mix(mix(.5,2.5,up),1.78,dn),ln);B.rotation.z=-.16*dn}
  const s=sm(2.65,2.95,t);L=mix(L,1,s);B.rotation.x=-.1*s;B.position.y-=.12*s;B.rotation.z=mix(B.rotation.z,.12,s);if(t>2.65)look=[0,0]}
 if(shot==1){const k=sm(3.45,5.15,t);dawn=k;tm2(mix(420,707,k));at([1.27,1.62,mix(1.55,1.3,k)],[1.27,1.78,-2.4],35);L=1;zs.forEach((z,i)=>{const a=((t-3.3)*.75+i/4)%1;z.visible=true;z.position.set(.78+.22*a+.06*Math.sin(a*9),1.25+a*1.1,-1.7);z.scale.setScalar(.1+.16*a);z.material.opacity=Math.sin(a*Math.PI)})}
 if(shot==2){tm2(707);const o=sm(5.52,5.6,t);at([.02,1.95,mix(1.9,1.3,sm(5.5,5.75,t))],[-.13,1.88,-2],35);L=1-o;sk=o;pup=mix(1,.42,o);br=[.1*o,.3*o];ct=-.8*o*Math.exp(-(t-5.52)*2);B.position.y+=.1*hit(t,5.52,.18);look=[t<6.0?.75:0,0];look[0]=mix(.8,0,sm(6.75,6.85,t));B.position.x=.012*Math.sin(t*70)*o;B.rotation.y=mix(.22,0,sm(6.7,6.85,t))*o;arm(0,-2.4*o,.25);arm(1,-2.4*o,.25)}
 else B.position.x=0;
 if(shot==3){tm2(708);const u=t-7.3;let x,d;const run=(a,b,x0,x1)=>mix(x0,x1,cl((u-a)/(b-a)));if(u<.95){x=run(0,.95,-1.5,2.4);d=1}else if(u<2){x=run(1.05,1.95,2.5,-2.7);d=-1}else{x=run(2.05,2.75,-2.8,.2);d=1}
  const first=u<1;tie.visible=foam.visible=brush.visible=!first;at([.0,1.5,6.7],[0,1.5,-.5],33);N.position.set(x,Math.abs(Math.sin(u*24))*.09,.6);N.rotation.y=d*.85;N.rotation.z=-d*.13;const c=u*24;legs[0].rotation.x=Math.sin(c)*1.15;legs[1].rotation.x=-Math.sin(c)*1.15;arm(0,Math.sin(c)*1.2-1.2,.5);arm(1,-Math.sin(c)*1.2-1.2,.5);sk=.55;pup=.6;br=[.07,.28];ct=.9+.2*Math.sin(c);tie.rotation.z=.5*Math.sin(c*.5);mouth=Math.max(v,.25);
  puffs.forEach((p,i)=>{const a=((u*3+i/14)%1);p.visible=true;p.position.set(x-d*(.35+a*1.3),.1+a*.28+.05*(i%3),.6+.2*Math.sin(i*5));p.scale.setScalar(.05+.13*a*(1-a)*4);p.material.opacity=.75*(1-a)})}
 if(shot==4){tm2(709);const u=t-9.3;at([-1.95,1.6,mix(5.1,4.6,sm(0,2.6,u))],[-1.95,1.6,-2.5],35);const sl=1-Math.pow(cl(u/.45),.5),turn=sm(.55,.78,u);N.position.set(-1.95-1.5*sl,0,-1.55);N.rotation.z=.3*sl;N.rotation.y=mix(2.35,.0,turn);B.rotation.x=-.22*(1-turn);sk=mix(.5,.0,turn);L=mix(.0,.42,turn);if(u>1.45&&u<1.58)L=1;br=[-.01*turn,mix(.2,-.05,turn)];ct=.4*hit(u,.45)+.2;arm(0,0,.12);arm(1,0,.12);mouth=v*.8;
  puffs.forEach((p,i)=>{const a=cl(u/.6);p.visible=u<.6;p.position.set(N.position.x-.2-i*.09,.1+.2*a*(i%3)*.5,-1.3+.1*Math.sin(i*5));p.scale.setScalar(.09*(1-a)+.02);p.material.opacity=.7*(1-a)});foam.visible=u<1.75}
 if(shot==5){tm2(710);const u=t-11.5;at([.36-.12*sm(.3,1.6,u),2.1,4.75-.7*sm(.3,1.6,u)],[.36,1.75,-2.2],35);const f=cl(u/.3);N.position.y+=1.9*(1-f*f);const im=hit(u,.3,.22);B.scale.set(1+.22*im,1-.25*im,1+.1*im);if(u>=.3){B.position.y-=.13;B.rotation.z=.1}L=1;sk=.15+.5*(1-f);ct=-.9*(1-f)+.5*im;arm(0,mix(-2.7,-.4,sm(.25,.45,u)),.6);arm(1,mix(-2.7,-.4,sm(.25,.45,u)),.6);duv.position.y=.05*im;fold.position.y=1.12+.05*im;
  if(t>12.9){ring=true;const o=sm(12.97,13.03,t);L=1-o;sk=o;pup=mix(1,.42,o);br=[.09*o,.3*o]}}
 else{duv.position.y=0;fold.position.y=1.12}
 clk.rotation.z=ring?.13*Math.sin(t*75):(shot==0&&t>2.42?.25*hit(t,2.42,.15):0);clk.position.y=.88+(ring?.05*Math.abs(Math.sin(t*40)):0);clk.scale.y=shot==0&&t>2.4?1-.3*Math.exp(-(t-2.4)*9):1;ham.rotation.z=ring?.5*Math.sin(t*90):0;
 spikes(cl(sk),t);capTail(ct);lid(cl(L));eyes.forEach((e,i)=>{e.piv.rotation.set(-look[1]*.5,look[0]*.55,0);e.hl.visible=L<.35;e.pu.scale.set(pup,pup,.3);e.ir.scale.set(mix(.75,1,pup),mix(.75,1,pup),.35)});
 brows.forEach((b,i)=>{const s=i?1:-1;b.position.y=.49+br[0];b.rotation.set(0,s*.3,Math.PI/2+s*-br[1])});
 mouth=cl(mouth);mo.scale.set(mix(.085,.105,mouth),mix(.012,.095,mouth),.04);ton.visible=mouth>.35;ton.position.y=-.055*mouth;
 // brosse
 if(brush.visible){B.updateWorldMatrix(true,false);const fall=t-11.05;if(fall<0){brush.position.copy(B.localToWorld(new T.Vector3(.05,-.12,.66)));brush.rotation.set(0,N.rotation.y,.1*Math.sin(t*40)*(shot==3?1:0))}else{brush.position.set(-1.8+.25*cl(fall*2),Math.max(.05,.66-4.9*fall*fall+(fall>.36?.0:0)),-.85);brush.rotation.set(0,.4,fall<.36?fall*9:0)}}
 // jour
 skyM.uniforms.a.value.set('#ffb27a').lerp(new T.Color('#cfeaf5'),dawn);skyM.uniforms.b.value.set('#7d86c4').lerp(new T.Color('#4fa5de'),dawn);skyM.uniforms.s.value.set(mix(.36,.62,dawn),mix(.38,.7,Math.sin(dawn*1.57)));
 sun.color.set('#ffb880').lerp(new T.Color('#ffe9c8'),dawn);sun.intensity=mix(2.5,3.4,dawn);sun.position.x=mix(-5,-3,dawn);S.environmentIntensity=mix(.32,.46,dawn)}
const out=document.createElement('canvas');out.width=W;out.height=H;document.body.append(out);const c=out.getContext('2d');
await document.fonts.ready;
window.frame=t=>{pose(t);R.render(S,cam);c.drawImage(R.domElement,0,0);const g=c.createRadialGradient(W/2,H*.52,W*.5,W/2,H*.52,H*.66);g.addColorStop(0,'#0000');g.addColorStop(1,'#20100055');c.fillStyle=g;c.fillRect(0,0,W,H);
 const s=SUB.find(s=>t>=s[0]&&t<s[1]);if(s){const k=t<.05?1:1+.18*Math.exp(-(t-s[0])*14)*Math.cos((t-s[0])*20);c.save();c.translate(W*.47,H*(t>9.3&&t<11.5?.115:.15));c.scale(k,k);c.font=`900 ${W*.082}px Inter`;c.wordSpacing=W*.012+'px';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=W*.02;c.strokeStyle='#2b1a10';let tx=s[2],w=c.measureText(tx).width;if(w>W*.8)c.scale(W*.8/w,W*.8/w);c.strokeText(tx,0,0);c.fillStyle='#fff';c.fillText(tx,0,0);c.restore()}
 return out.toDataURL('image/jpeg',.94)};
window.ready=1;
