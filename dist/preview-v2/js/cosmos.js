// FilmForge cosmos: resolution-independent WebGL background (low-poly crystals + glowing planet)
import * as THREE from '../vendor/three.module.min.js';
const cv=document.getElementById('cosmos');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let r;try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){cv.remove();throw e}
r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,200);cam.position.z=30;
scene.add(new THREE.AmbientLight(0x9a86ff,.9));
const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(-8,12,14);scene.add(key);
const rim=new THREE.PointLight(0x5b7bff,180,80);rim.position.set(14,-6,10);scene.add(rim);
const lim=new THREE.PointLight(0xc3f400,60,60);lim.position.set(-16,-10,6);scene.add(lim);
// planet
const pg=new THREE.SphereGeometry(5.2,96,96);
const pm=new THREE.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:`varying vec3 n;varying vec3 p;void main(){n=normalize(normalMatrix*normal);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`uniform float t;varying vec3 n;varying vec3 p;void main(){float f=pow(1.-max(dot(n,vec3(0,0,1)),0.),2.2);float b=sin(p.y*2.2+t*.3+sin(p.x*1.3)*1.4)*.5+.5;vec3 c=mix(vec3(.30,.18,.78),vec3(.55,.45,1.),b);c=mix(c,vec3(.75,.95,1.),smoothstep(.3,1.,dot(n,normalize(vec3(-.5,.6,.6))))*.55);c+=vec3(.6,.5,1.)*f*1.4;gl_FragColor=vec4(c,1.);}`});
const planet=new THREE.Mesh(pg,pm);planet.position.set(15,6,-10);scene.add(planet);
const halo=new THREE.Mesh(new THREE.SphereGeometry(6.6,64,64),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false,
vertexShader:`varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec3 n;void main(){float i=pow(.72-dot(n,vec3(0,0,1)),3.);gl_FragColor=vec4(.62,.5,1.,1.)*i*1.6;}`}));
halo.position.copy(planet.position);scene.add(halo);
const ring=new THREE.Mesh(new THREE.RingGeometry(7.4,9.6,128),new THREE.MeshBasicMaterial({color:0xc9b6ff,transparent:true,opacity:.18,side:THREE.DoubleSide}));
ring.position.copy(planet.position);ring.rotation.set(1.2,.2,-.35);scene.add(ring);
// crystals
const cols=[0xb79cff,0x9d7bff,0x7b52e8,0xd9c8ff,0x6a3fd6];const crystals=[];
const geos=[new THREE.IcosahedronGeometry(1,0),new THREE.DodecahedronGeometry(1,0),new THREE.OctahedronGeometry(1,0),new THREE.IcosahedronGeometry(1,1)];
function rnd(a,b){return a+Math.random()*(b-a)}
for(let i=0;i<34;i++){const lime=i%11===4;const g=geos[i%geos.length].clone();const pos=g.attributes.position;for(let k=0;k<pos.count;k++)pos.setXYZ(k,pos.getX(k)*rnd(.8,1.25),pos.getY(k)*rnd(.8,1.3),pos.getZ(k)*rnd(.8,1.2));g.computeVertexNormals();
const m=new THREE.MeshStandardMaterial({color:lime?0xc3f400:cols[i%cols.length],flatShading:true,roughness:.42,metalness:.12,emissive:lime?0x3c5200:0x1a0b4a,emissiveIntensity:lime?.6:.5});
const c=new THREE.Mesh(g,m);const s=i<6?rnd(1.8,3.4):rnd(.25,1.2);c.scale.setScalar(s);
let x=rnd(-26,26),y=rnd(-15,15);if(Math.abs(x)<9&&Math.abs(y)<5)x+=x<0?-10:10;c.position.set(x,y,rnd(-22,6));
c.userData={rx:rnd(-.3,.3),ry:rnd(-.3,.3),fy:rnd(.2,.6),ph:rnd(0,6.28),y0:c.position.y};scene.add(c);crystals.push(c)}
// stars
const sg=new THREE.BufferGeometry();const N=1800,arr=new Float32Array(N*3);for(let i=0;i<N;i++){arr[i*3]=rnd(-90,90);arr[i*3+1]=rnd(-60,60);arr[i*3+2]=rnd(-90,-20)}
sg.setAttribute('position',new THREE.BufferAttribute(arr,3));const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xe9ddff,size:.16,transparent:true,opacity:.8,sizeAttenuation:true}));scene.add(stars);
let mx=0,my=0,tx=0,ty=0,sy=0;addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5);ty=(e.clientY/innerHeight-.5)},{passive:true});addEventListener('scroll',()=>{sy=scrollY},{passive:true});
function size(){const w=innerWidth,h=innerHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();planet.position.x=w<700?4:15;planet.position.y=w<700?9:6;halo.position.copy(planet.position);ring.position.copy(planet.position);}
addEventListener('resize',size);size();
const clock=new THREE.Clock();let run=true;document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)loop()});
function frame(){const t=clock.getElapsedTime();mx+=(tx-mx)*.04;my+=(ty-my)*.04;
cam.position.x=mx*3;cam.position.y=-my*2-sy*.004;cam.lookAt(0,-sy*.004,0);pm.uniforms.t.value=t;planet.rotation.y=t*.05;ring.rotation.z=-.35+t*.01;
for(const c of crystals){const u=c.userData;c.rotation.x+=u.rx*.01;c.rotation.y+=u.ry*.01;c.position.y=u.y0+Math.sin(t*u.fy+u.ph)*.6}
stars.rotation.z=t*.004;r.render(scene,cam)}
function loop(){if(!run)return;frame();requestAnimationFrame(loop)}
if(reduce)frame();else loop();
window.__cosmos=true;
