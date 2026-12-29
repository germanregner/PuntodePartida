/* Estudio 3D compartido por las muestras: luz de ventana, sombra blanda y giro con el dedo. Necesita THREE (r160). */
function estudio(cv,{fov=28,cam=[0,2,9],mira=[0,1.4,0],giro=.5,max=.9,fondo=null,luz=[4,7,5]}){
  /* en el teléfono de la portada se ve chico: menos puntos y menos sombra, para no agotar la memoria */
  const chica=location.hash==='#muestra'&&!/3d/.test(location.search);
  /* seguro: si la vez anterior la página se cortó con el 3D prendido, este teléfono usa las fotos durante 30 días */
  const nota=(k,v)=>{try{return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}},toca=matchMedia('(pointer:coarse)').matches;
  /* en el teléfono, nada de 3D en vivo: apagaba la pantalla entera (29/12) */
  if(toca&&innerWidth<900&&!/3d/.test(location.search))throw Error('en el teléfono van las fotos');
  if(toca){if(+nota('gr_3d')>0){nota('gr_sin3d',Date.now());nota('gr_3d',null)}if(Date.now()-(+nota('gr_sin3d')||0)<2592e6)throw Error('este teléfono usa las fotos');nota('gr_3d',Date.now());document.addEventListener('visibilitychange',()=>nota('gr_3d',document.hidden||suelto?null:Date.now()))}
  let suelto=false;const T=THREE,r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:!fondo});
  r.setPixelRatio(Math.min(chica?1.5:2,devicePixelRatio||1));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.3;
  const s=new T.Scene(),c=new T.PerspectiveCamera(fov,1,.1,80),g=new T.Group();s.add(g);if(fondo)s.background=new T.Color(fondo);
  /* entorno: tres paneles de luz */
  const e=new T.Scene();e.background=new T.Color(0x8c8c8c);const pan=(w,h,x,y,z,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};pan(6,6,7,5,4,5);pan(4,7,-8,3,2,1.6);pan(8,3,0,8,0,2.2);
  const pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(e,.04).texture;
  const k=new T.DirectionalLight(0xfff3e2,2.1);k.position.set(...luz);k.castShadow=true;k.shadow.mapSize.setScalar(chica?1024:2048);k.shadow.radius=16;k.shadow.blurSamples=20;k.shadow.bias=-.0004;k.shadow.normalBias=.02;const q=k.shadow.camera;q.left=q.bottom=-6;q.right=q.top=6;q.far=30;s.add(k);
  const E={T,s,c,g,r,k,cam,mira,ay:0,ty:0,pide:false,antes:null,
    dibuja(){r.render(s,c);E.antes&&E.antes()},
    pinta(){if(!E.pide){E.pide=true;requestAnimationFrame(()=>{E.pide=false;const d=E.ty-E.ay;E.ay+=d*.2;g.rotation.y=E.ay;E.dibuja();if(Math.abs(d)>.002)E.pinta()})}},
    encuadra(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setSize(w,h,false);c.aspect=w/h;c.position.set(...E.cam);c.lookAt(...E.mira);E.ajusta&&E.ajusta(w,h);c.updateProjectionMatrix();E.pinta()}};
  /* al cerrarse la página suelta el 3D: si no, cada cambio de teléfono deja uno abierto y el siguiente no arranca */
  window.suelta3d=()=>{if(suelto)return;suelto=true;toca&&nota('gr_3d',null);try{r.dispose();r.forceContextLoss()}catch{}};addEventListener('pagehide',window.suelta3d);cv.addEventListener('webglcontextlost',()=>{if(!suelto){suelto=true;toca&&nota('gr_3d',null);E.perdido&&E.perdido()}});
  new ResizeObserver(()=>E.encuadra()).observe(cv);
  let x0=null,a0;cv.style.touchAction='pan-y';cv.addEventListener('pointerdown',v=>{x0=v.clientX;a0=E.ty;cv.setPointerCapture(v.pointerId)});cv.addEventListener('pointermove',v=>{if(x0===null)return;E.ty=Math.max(-max,Math.min(max,a0+(v.clientX-x0)/cv.clientWidth*giro*4));E.pinta()});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>x0=null);
  return E}
/* sin 3D: queda la foto, y se avisa a la portada para que lo intente una vez más */
function sin3d(foto,alt,...fuera){for(const e of[document.querySelector('#cv'),...fuera])if(e)e.hidden=true;const z=document.querySelector('#esc');if(!z.querySelector('img.sola')){const i=new Image();i.className='sola';i.src=foto;i.alt=alt;i.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0';z.prepend(i)}}
const vacia=g=>{while(g.children.length){const o=g.children[0];g.remove(o);o.traverse(m=>{m.geometry&&m.geometry.dispose()})}};
/* azar repetible: la misma elección dibuja siempre lo mismo */
const azar=n=>()=>{n|=0;n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pesos=n=>'$ '+Math.round(n).toLocaleString('es-AR');
const fechaLarga=v=>{if(!v)return'';const[a,m,d]=v.split('-').map(Number);return new Date(a,m-1,d).toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})};
const enDias=n=>{const d=new Date();d.setDate(d.getDate()+n);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
async function copia(t,b){const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copiado'}catch{b.textContent='No se pudo copiar'}setTimeout(()=>b.textContent=o,1800)}
