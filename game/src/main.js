import * as THREE from 'three';
const root=document.querySelector('#app'),scene=new THREE.Scene();scene.background=new THREE.Color(0x9db2c0);scene.fog=new THREE.Fog(0x9db2c0,45,190);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,240);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;root.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd9eaff,0x64503b,1.55));const sun=new THREE.DirectionalLight(0xffd5a2,2.7);sun.position.set(-25,38,-20);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=7;sun.shadow.bias=-.00025;scene.add(sun);
const mat=(c,r=.6,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
// Procedural asphalt: fine grain, worn patches, faint cracks and paired tire wear.
const roadCanvas=document.createElement('canvas');roadCanvas.width=1024;roadCanvas.height=2048;const rc=roadCanvas.getContext('2d');rc.fillStyle='#303234';rc.fillRect(0,0,1024,2048);
for(let i=0;i<26000;i++){const x=Math.random()*1024,y=Math.random()*2048,v=35+Math.random()*45;rc.fillStyle='rgba('+v+','+v+','+v+', '+(.025+Math.random()*.07)+')';rc.fillRect(x,y,1+Math.random()*3,1+Math.random()*3)}
for(let i=0;i<34;i++){let x=Math.random()*1024,y=Math.random()*2048;rc.strokeStyle='rgba(12,13,14,.18)';rc.lineWidth=1+Math.random()*2;rc.beginPath();rc.moveTo(x,y);for(let j=0;j<5;j++){x+=(Math.random()-.5)*35;y+=12+Math.random()*35;rc.lineTo(x,y)}rc.stroke()}
for(const x of [365,659]){rc.strokeStyle='rgba(12,13,14,.20)';rc.lineWidth=15;rc.beginPath();rc.moveTo(x,0);rc.bezierCurveTo(x-12,550,x+15,1450,x,2048);rc.stroke();rc.strokeStyle='rgba(105,105,100,.07)';rc.lineWidth=3;rc.stroke()}
const roadTexture=new THREE.CanvasTexture(roadCanvas);roadTexture.wrapS=roadTexture.wrapT=THREE.RepeatWrapping;roadTexture.colorSpace=THREE.SRGBColorSpace;roadTexture.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);
const asphalt=new THREE.MeshStandardMaterial({color:0xffffff,map:roadTexture,roughness:.92,metalness:0});
const sand=mat(0x927c5d,.96),white=mat(0xe4ddc9,.8),beige=mat(0xb7a58a,.88),glass=mat(0x1b343d,.2,.3),palm=mat(0x20533a,.9),trunk=mat(0x6d4b30,.95),burgundy=mat(0x65091f,.32,.48),rubber=mat(0x101214,.96),alloy=mat(0xaab0b5,.32,.7);
function mesh(g,m,x,y,z,parent=scene){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
mesh(new THREE.PlaneGeometry(300,300),sand,0,-.2,-70).rotation.x=-Math.PI/2;mesh(new THREE.PlaneGeometry(15,240),asphalt,0,-.08,-75).rotation.x=-Math.PI/2;
for(let z=8;z>-190;z-=8)for(let x of [-2.5,2.5])mesh(new THREE.BoxGeometry(.12,.025,3.5),white,x,-.045,z);
for(let s of [-1,1])for(let i=0;i<20;i++){let z=-i*9-5,x=s*(12+(i%3)*1.5),h=5+(i%4)*1.5;mesh(new THREE.BoxGeometry(5,h,5),beige,x,h/2-.15,z);mesh(new THREE.BoxGeometry(3.5,h*.25,.08),glass,x,h*.62,z+2.55);let tx=s*(8.7+i%2);mesh(new THREE.CylinderGeometry(.13,.2,3.5,9),trunk,tx,1.75,z);for(let a=0;a<7;a++){let q=a*Math.PI*2/7,l=mesh(new THREE.ConeGeometry(.17,2,6),palm,tx+Math.cos(q)*.8,3.2,z+Math.sin(q)*.8);l.rotation.z=-Math.cos(q)*.8;l.rotation.x=Math.sin(q)*.8}}
const car=new THREE.Group();scene.add(car);car.position.set(0,0,2);
// Detailed procedural sedan body, inspired by the proportions of a Dena Plus Turbo.
const paint=new THREE.MeshPhysicalMaterial({color:0x720b28,roughness:.24,metalness:.62,clearcoat:1,clearcoatRoughness:.16});
const chrome=mat(0xc5cbd0,.2,.9),darkTrim=mat(0x171a1c,.42,.25),lampRed=new THREE.MeshStandardMaterial({color:0xf20b24,emissive:0x8b0010,emissiveIntensity:.7}),lampWhite=new THREE.MeshStandardMaterial({color:0xf4f5ff,emissive:0x9caaff,emissiveIntensity:.35});
mesh(new THREE.BoxGeometry(1.92,.48,4.55),paint,0,.68,0,car);
mesh(new THREE.BoxGeometry(1.84,.18,4.2),darkTrim,0,.45,0,car);
mesh(new THREE.BoxGeometry(1.78,.30,1.12),paint,0,.96,-1.62,car);
mesh(new THREE.BoxGeometry(1.78,.28,.92),paint,0,.94,1.78,car);
mesh(new THREE.BoxGeometry(1.66,.68,2.18),paint,0,1.27,-.05,car);
mesh(new THREE.BoxGeometry(1.52,.42,1.72),glass,0,1.30,-.10,car);
mesh(new THREE.BoxGeometry(1.48,.35,.32),paint,0,1.28,-1.27,car);
mesh(new THREE.BoxGeometry(1.48,.35,.32),paint,0,1.28,1.08,car);
// Front and rear glass, bumpers, grille and license plate.
mesh(new THREE.BoxGeometry(1.48,.055,.82),glass,0,1.42,-1.16,car);
mesh(new THREE.BoxGeometry(1.48,.055,.72),glass,0,1.42,.98,car);
mesh(new THREE.BoxGeometry(1.88,.18,.16),darkTrim,0,.57,-2.27,car);
mesh(new THREE.BoxGeometry(1.88,.18,.16),darkTrim,0,.57,2.27,car);
mesh(new THREE.BoxGeometry(.78,.20,.045),darkTrim,0,.78,-2.34,car);
mesh(new THREE.BoxGeometry(.62,.12,.035),chrome,0,.78,-2.37,car);
mesh(new THREE.BoxGeometry(.55,.16,.035),white,0,.72,2.36,car);
for(let s of [-1,1]){
 mesh(new THREE.BoxGeometry(.40,.19,.075),lampRed,s*.68,.83,2.34,car);
 mesh(new THREE.BoxGeometry(.38,.13,.06),lampWhite,s*.68,.92,-2.32,car);
 mesh(new THREE.BoxGeometry(.12,.12,.30),paint,s*.98,1.17,-.78,car);
 mesh(new THREE.BoxGeometry(.14,.08,.22),glass,s*1.03,1.19,-.78,car);
 mesh(new THREE.BoxGeometry(.045,.045,.62),chrome,s*.91,.91,-.12,car);
 mesh(new THREE.BoxGeometry(.045,.045,.62),chrome,s*.91,.91,.72,car);
}
const wheels=[];
for(let s of [-1,1])for(let z of [-1.48,1.48]){
 const tire=mesh(new THREE.CylinderGeometry(.405,.405,.25,40),rubber,s*.96,.43,z,car);tire.rotation.z=Math.PI/2;wheels.push(tire);
 for(let side of [-1,1]){
  const x=s*.96+side*.135;
  const disc=mesh(new THREE.CylinderGeometry(.285,.285,.025,32),alloy,x,.43,z,car);disc.rotation.z=Math.PI/2;
  const hub=mesh(new THREE.CylinderGeometry(.075,.075,.035,20),chrome,x+side*.018,.43,z,car);hub.rotation.z=Math.PI/2;
  for(let a=0;a<10;a++){const q=a*Math.PI*2/10;const spoke=mesh(new THREE.BoxGeometry(.025,.045,.22),chrome,x+side*.02,.43+Math.sin(q)*.12,z+Math.cos(q)*.12,car);spoke.rotation.x=-q;}
 }
}
const traffic=[];for(let i=0;i<6;i++){let g=new THREE.Group();g.position.set((i%3-1)*3,-0,-22-i*25);scene.add(g);mesh(new THREE.BoxGeometry(1.8,.65,3.6),mat([0xd4d3cc,0x344c50,0x9b7a3d][i%3],.3,.35),0,.65,0,g);mesh(new THREE.BoxGeometry(1.4,.5,1.7),glass,0,1.15,-.1,g);traffic.push(g)}
let speed=0,steer=0,started=false;const key={left:false,right:false,gas:false,brake:false};document.querySelectorAll('[data-k]').forEach(b=>{let k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();key[k]=true;b.setPointerCapture(e.pointerId)};['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>key[k]=false))});
const map={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake'};addEventListener('keydown',e=>{if(map[e.key])key[map[e.key]]=true});addEventListener('keyup',e=>{if(map[e.key])key[map[e.key]]=false});
document.querySelector('#go').onclick=()=>{started=true;document.querySelector('#start').style.display='none'};
let last=performance.now();function loop(t){let dt=Math.min((t-last)/1000,.04);last=t;if(started){speed=THREE.MathUtils.clamp(speed+(key.gas?22:-8)*dt-(key.brake?34*dt:0),0,130);let dir=(key.right?1:0)-(key.left?1:0);steer=THREE.MathUtils.damp(steer,dir,5,dt);car.position.x=THREE.MathUtils.clamp(car.position.x+steer*speed*.012*dt,-4.7,4.7);car.rotation.y=-steer*.12;wheels.forEach(w=>w.rotation.x+=speed*dt*.09);traffic.forEach(g=>{g.position.z+=speed*dt*.22;if(g.position.z>12)g.position.z=-165-Math.random()*25})}camera.position.lerp(new THREE.Vector3(car.position.x*.55,5,10.5),.09);camera.lookAt(car.position.x*.35,1,-13);document.querySelector('#speed').textContent=Math.round(speed).toLocaleString('fa-IR')+' km/h';renderer.render(scene,camera);requestAnimationFrame(loop)}requestAnimationFrame(loop);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
