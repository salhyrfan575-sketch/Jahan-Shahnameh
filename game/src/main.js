import * as THREE from 'three';
const root=document.querySelector('#app');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9bb7c8);scene.fog=new THREE.FogExp2(0xb7b5a8,.0032);
const camera=new THREE.PerspectiveCamera( sixty=62, innerWidth/innerHeight,.1,420);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;root.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdcecff,0x6a5139,1.35));
const sun=new THREE.DirectionalLight(0xffd5a5,3.0);sun.position.set(-32,48,-24);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-35;sun.shadow.camera.right=35;sun.shadow.camera.top=42;sun.shadow.camera.bottom=-42;sun.shadow.bias=-.0002;sun.shadow.normalBias=.025;sun.shadow.radius=6;scene.add(sun);
const fill=new THREE.DirectionalLight(0xb9d8e8,.65);fill.position.set(20,12,12);scene.add(fill);
const mat=(c,r=.7,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function proceduralMaps(base,rough=.8,scale=512){
 const c=document.createElement('canvas');c.width=c.height=scale;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,scale,scale);
 for(let i=0;i<scale*scale/5;i++){let p=Math.random()*scale,q=Math.random()*scale,v=Math.random()*70-35;x.fillStyle='rgba('+((v>0)?255:0)+','+((v>0)?255:0)+','+((v>0)?255:0)+','+(Math.abs(v)/500)+')';x.fillRect(p,q,1.5,1.5)}
 const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const n=document.createElement('canvas');n.width=n.height=scale;const nx=n.getContext('2d');nx.fillStyle='rgb(128,128,255)';nx.fillRect(0,0,scale,scale);
 for(let i=0;i<scale*scale/12;i++){let p=Math.random()*scale,q=Math.random()*scale,v=100+Math.random()*55;nx.fillStyle='rgb('+v+','+(v+Math.random()*20)+',255)';nx.fillRect(p,q,2,2)}
 const normal=new THREE.CanvasTexture(n);normal.wrapS=normal.wrapT=THREE.RepeatWrapping;normal.repeat.set(3,8);
 return {map:tex,normalMap:normal,roughness:rough};
}
const roadMaps=proceduralMaps('#383a3a',.96);
const asphalt=new THREE.MeshStandardMaterial({color:0xffffff,...roadMaps,normalScale:new THREE.Vector2(.45,.45)});
const sand=mat(0x9b8666,.98),curb=mat(0xc5b69a,.9),white=mat(0xe8e2d5,.7),glass=new THREE.MeshPhysicalMaterial({color:0x243b43,roughness:.12,metalness:.25,transmission:.12,transparent:true,opacity:.88}),palmMat=mat(0x24533a,.92),trunkMat=mat(0x6c4a2d,.98),rubber=new THREE.MeshStandardMaterial({color:0x111315,...proceduralMaps('#242526',.98),normalScale:new THREE.Vector2(.7,.7)}),alloy=mat(0xb9c1c6,.27,.85);
function add(g,m,x,y,z,parent=scene){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
const ground=add(new THREE.PlaneGeometry(360,480),sand,0,-.22,-100);ground.rotation.x=-Math.PI/2;
const road=add(new THREE.PlaneGeometry(16,420),asphalt,0,-.08,-170);road.rotation.x=-Math.PI/2;
for(let side of [-1,1]){const edge=add(new THREE.BoxGeometry(.22,.16,420),curb,side*8.05,-.01,-170);for(let z=25;z>-380;z-=7)add(new THREE.BoxGeometry(.13,.018,3.1),white,side*7.55,.012,z)}
for(let z=22;z>-390;z-=12)add(new THREE.BoxGeometry(.13,.018,5.3),white,0,.012,z);
const buildingMats=[mat(0xb9a68c,.9),mat(0xc9b89d,.9),mat(0x9f907b,.92)];
for(let side of [-1,1])for(let i=0;i<30;i++){let z=-i*13-14,x=side*(15+(i%3)*3),h=5+(i%5)*1.6;let b=add(new THREE.BoxGeometry(6+(i%2),h,7),buildingMats[i%3],x,h/2-.2,z);for(let row=0;row<Math.floor(h/1.6);row++)for(let col=-1;col<=1;col++)add(new THREE.BoxGeometry(.55,.7,.035),glass,x+col*1.65,.9+row*1.35,z+3.53,b)}
function makePalm(x,z){const g=new THREE.Group();scene.add(g);g.position.set(x,0,z);const trunk=add(new THREE.CylinderGeometry(.16,.27,4.7,12),trunkMat,0,2.35,0,g);trunk.rotation.z=.035;
 for(let a=0;a<9;a++){let q=a*Math.PI*2/9;const fr=add(new THREE.ConeGeometry(.22,3.3,7),palmMat,Math.cos(q)*1.1,4.55+Math.sin(q)*.35,Math.sin(q)*1.1,g);fr.rotation.z=-Math.cos(q)*.8;fr.rotation.x=Math.sin(q)*.8}
 for(let k=0;k<5;k++){const fruit=add(new THREE.SphereGeometry(.12,10,8),mat(0x88602b,.7),Math.cos(k*1.25)*.28,4.2,Math.sin(k*1.25)*.28,g)}
 return g}
const palms=[];for(let i=0;i<28;i++)for(let s of [-1,1])palms.push(makePalm(s*(10.5+(i%3)*1.3),-i*14-7));
const car=new THREE.Group();scene.add(car);car.position.set(0,0,3);
const paint=new THREE.MeshPhysicalMaterial({color:0x720b2a,metalness:.72,roughness:.2,clearcoat:1,clearcoatRoughness:.12});
const chrome=mat(0xcbd1d5,.18,.92),black=mat(0x101416,.4,.15),red=new THREE.MeshStandardMaterial({color:0xf20b24,emissive:0x70000c,emissiveIntensity:.8}),head=new THREE.MeshStandardMaterial({color:0xfff0cf,emissive:0xffd18a,emissiveIntensity:1.6});
const body=add(new THREE.BoxGeometry(1.95,.49,4.65),paint,0,.69,0,car);body.scale.set(1,1,1);
add(new THREE.BoxGeometry(1.78,.23,1.05),paint,0,.99,-1.7,car);add(new THREE.BoxGeometry(1.78,.22,.85),paint,0,.97,1.86,car);
const cabin=add(new THREE.BoxGeometry(1.62,.72,2.18),paint,0,1.29,-.05,car);cabin.scale.set(1,.95,1);
add(new THREE.BoxGeometry(1.48,.46,1.7),glass,0,1.31,-.08,car);
add(new THREE.BoxGeometry(1.48,.07,.78),glass,0,1.45,-1.12,car);add(new THREE.BoxGeometry(1.48,.07,.68),glass,0,1.45,.99,car);
for(let s of [-1,1]){
 add(new THREE.BoxGeometry(.42,.2,.08),head,s*.67,.83,-2.36,car);add(new THREE.BoxGeometry(.43,.19,.08),red,s*.67,.83,2.36,car);
 add(new THREE.BoxGeometry(.5,.12,.08),black,s*.68,.56,-2.37,car);add(new THREE.BoxGeometry(.5,.12,.08),black,s*.68,.56,2.37,car);
 add(new THREE.BoxGeometry(.12,.12,.3),paint,s*.99,1.18,-.78,car);
 add(new THREE.BoxGeometry(.13,.08,.23),glass,s*1.04,1.19,-.78,car);
 add(new THREE.BoxGeometry(.045,.045,.58),chrome,s*.91,.91,-.12,car);add(new THREE.BoxGeometry(.045,.045,.58),chrome,s*.91,.91,.72,car);
 add(new THREE.BoxGeometry(.025,.025,1.6),black,s*1,.72,.05,car);
}
add(new THREE.BoxGeometry(.8,.19,.045),black,0,.78,-2.39,car);add(new THREE.BoxGeometry(.62,.12,.04),chrome,0,.78,-2.42,car);
add(new THREE.BoxGeometry(.55,.14,.04),white,0,.72,2.39,car);
const wheels=[],frontPivots=[];
for(let s of [-1,1])for(let z of [-1.52,1.52]){
 const pivot=new THREE.Group();pivot.position.set(s*.98,.43,z);car.add(pivot);if(z<0)frontPivots.push(pivot);
 const tire=add(new THREE.CylinderGeometry(.405,.405,.27,40),rubber,0,0,0,pivot);tire.rotation.z=Math.PI/2;wheels.push(tire);
 const rim=add(new THREE.CylinderGeometry(.29,.29,.285,40),alloy,s*.0,0,0,pivot);rim.rotation.z=Math.PI/2;
 for(let a=0;a<10;a++){let q=a*Math.PI*2/10;let sp=add(new THREE.BoxGeometry(.045,.045,.25),chrome,0,Math.sin(q)*.12,Math.cos(q)*.12,pivot);sp.rotation.x=-q}
 const hub=add(new THREE.CylinderGeometry(.075,.075,.3,20),chrome,0,0,0,pivot);hub.rotation.z=Math.PI/2;
}
const traffic=[];for(let i=0;i<7;i++){const g=new THREE.Group();g.position.set((i%3-1)*3.2,0,-30-i*42);scene.add(g);const c=mat([0xd4d0c5,0x354c53,0x8e2631,0x9a8b70][i%4],.28,.45);add(new THREE.BoxGeometry(1.85,.68,3.8),c,0,.66,0,g);add(new THREE.BoxGeometry(1.5,.48,1.8),glass,0,1.2,-.12,g);traffic.push(g)}
const key={left:false,right:false,gas:false,brake:false};let speed=0,steer=0,started=false,worldTravel=0;
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();key[k]=true;b.setPointerCapture(e.pointerId)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>key[k]=false))});
const keys={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake'};addEventListener('keydown',e=>{if(keys[e.key])key[keys[e.key]]=true});addEventListener('keyup',e=>{if(keys[e.key])key[keys[e.key]]=false});
document.querySelector('#go').onclick=()=>{started=true;document.querySelector('#start').style.display='none'};
let last=performance.now();function animate(t){const dt=Math.min((t-last)/1000,.04);last=t;
 if(started){const accel=key.gas?19:0;const brake=key.brake?34:0;speed=THREE.MathUtils.clamp(speed+(accel-5-brake)*dt,0,155);const dir=(key.right?1:0)-(key.left?1:0);steer=THREE.MathUtils.damp(steer,dir,4.5,dt);car.position.x=THREE.MathUtils.clamp(car.position.x+steer*(.7+speed*.018)*dt,-5.7,5.7);car.rotation.y=THREE.MathUtils.damp(car.rotation.y,-steer*Math.min(speed/180,.22),3,dt);frontPivots.forEach(p=>p.rotation.y=-steer*.42);wheels.forEach(w=>w.rotation.x-=speed*dt*.16);worldTravel+=speed*dt*.23;traffic.forEach(g=>{g.position.z+=speed*dt*.23;if(g.position.z>18){g.position.z=-360-Math.random()*70;g.position.x=(Math.floor(Math.random()*3)-1)*3.2}});palms.forEach(p=>{p.position.z+=speed*dt*.23;if(p.position.z>20)p.position.z-=390})}
 const target=new THREE.Vector3(car.position.x*.5,4.9,10.8);camera.position.lerp(target,.075);camera.lookAt(car.position.x*.35,1.05,-13);
 document.querySelector('#speed').textContent=Math.round(speed).toLocaleString('fa-IR')+' km/h';renderer.render(scene,camera);requestAnimationFrame(animate)}
requestAnimationFrame(animate);addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
