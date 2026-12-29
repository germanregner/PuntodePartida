/* LISTA DE PRECIOS: único lugar donde se cambian. La usan la página pública y el presupuestador.
   Todo precio sale de horas × HORA. Las horas son estimaciones; se corrigen con cada trabajo real. */
const PRE={
 fecha:'28 de diciembre de 2026',HORA:25000,PLAN:22500,SUELTA:30000,URG:1.5,SEMANA:12,VALE:10,RONDAS:2,GARANTIA:30,TARJETA:2151.5,
 /* id: [nombre, horas, qué incluye] */
 T:{
  rel:['Reunión y plan de la página',2,'Qué vendés, a quién y qué tiene que pasar cuando alguien entra'],
  dis:['Diseño a medida',6,'Una propuesta visual propia para tu negocio, en teléfono y computadora'],
  arm:['Armado de la página',6,'Una página completa, de la portada al contacto'],
  tex:['Carga de tus textos y fotos',2,'Hasta 12 fotos. Las acomodo y las achico para que abra rápido'],
  wa:['Contacto directo',1,'Botón de WhatsApp con el mensaje ya empezado, mapa y horarios'],
  pub:['Puesta en internet',2,'Dominio a tu nombre, candado de seguridad y alojamiento'],
  pru:['Prueba en teléfonos y computadora',1,'Reviso cada botón antes de mostrártela'],
  arma:['El cliente arma su pedido',10,'Elige opciones, ve el precio y te manda el pedido completo'],
  cat:['Carta o catálogo que cambiás vos',12,'Sumás productos, precios y «no hay» desde tu teléfono'],
  mp:['Cobro con Mercado Pago',10,'La plata va directo a tu cuenta. La comisión la cobra Mercado Pago'],
  tur:['Turnos y reservas',16,'Días, horarios y cupos. Nadie reserva dos veces el mismo lugar'],
  avi:['Avisos automáticos',6,'Un correo cuando entra un pedido o se acerca un turno'],
  relp:['Relevamiento del trabajo',6,'Miro cómo se hace hoy, quién pasa qué a quién y dónde se pierde'],
  maq:['Maqueta que funciona',24,'Se toca con datos inventados. La prueba tu equipo antes de gastar en el resto'],
  dat:['Datos guardados y compartidos',24,'Todos ven lo mismo al mismo tiempo, con copia de seguridad diaria'],
  usu:['Usuarios y permisos',10,'Cada persona entra con su clave y ve lo que le toca'],
  pue:['Pantallas para cada puesto',12,'Por ejemplo: mostrador, cocina y encargado'],
  tab:['Tablero para quien dirige',16,'Qué está pendiente, qué está demorado y los números del día'],
  cap:['Puesta en marcha con tu equipo',6,'Una guía corta y dos encuentros para arrancar'],
  prl:['Prueba en el lugar',8,'Una semana de uso real, con ajustes'],
  sec:['Página o sección extra',3,'Por ejemplo: nosotros, trabajos hechos, preguntas'],
  esc:['Escribo los textos por vos',3,'Me contás en un audio y te lo devuelvo escrito'],
  car:['Carga de 20 productos',2,'Nombre, foto, descripción y precio'],
  goo:['Ficha de Google con mapa',2,'Para que te encuentren cuando buscan tu rubro en la zona'],
  idi:['Otro idioma',5,'La misma página en inglés o portugués, revisada'],
  ins:['Ícono en el teléfono, sin tienda',4,'Queda en la pantalla de inicio y abre a pantalla completa, en Android y en iPhone'],
  mar:['Marca básica',14,'Logo, colores y letras, en versión clara y oscura, para página, redes y carteles'],
  man:['Guía de uso de la marca',8,'Para que se vea igual en un cartel, una bolsa y una publicación'],
  mig:['Pasar tus datos al sistema nuevo',6,'Una planilla ordenada, revisada y cargada'],
  wap:['Avisos automáticos por WhatsApp',12,'Meta cobra aparte cada mensaje que sale solo'],
  int:['Conexión con otro programa',16,'Facturación, calendario u otro sistema que ya uses'],
  and:['Publicación en Google Play',16,'Versión para Android, ficha, imágenes, privacidad y la prueba que pide Google']},
 /* id: [nombre, para qué, tareas {id:cantidad}] */
 P:{
  pagina:['Una página','Que te encuentren, entiendan qué hacés y te escriban',{rel:1,dis:1,arm:1,tex:1,wa:1,pub:1,pru:1}],
  pedido:['Página que arma el pedido','Tortas, muebles, eventos: cada trabajo es distinto',{rel:1,dis:1,arm:1,arma:1,tex:1,wa:1,pub:1,pru:1}],
  tienda:['Tienda o carta con cobro','Vendés lo mismo muchas veces y querés cobrar ahí',{rel:1,dis:1,arm:1,cat:1,mp:1,tex:1,wa:1,pub:1,pru:1}],
  turnos:['Página con turnos','Peluquería, consultorio, clases, canchas',{rel:1,dis:1,arm:1,tur:1,avi:1,tex:1,wa:1,pub:1,pru:1}],
  maqueta:['Solo la maqueta','Ver la aplicación funcionando antes de decidir',{relp:1,maq:1}],
  app:['Aplicación para tu equipo','Pedidos, controles, mercadería: varias personas y varios pasos',{relp:1,maq:1,dat:1,usu:1,pue:3,tab:1,prl:1,cap:1,pub:1}]},
 EX:['mar','man','sec','esc','car','goo','idi','arma','cat','mp','tur','avi','wap','usu','dat','mig','int','ins','and'],DESDE:['int'],VARIOS:['sec','car','pue','idi'],
 /* planes: [nombre, horas de control, horas de cambios, para quién] */
 M:{no:['Sin plan',0,0,'La página es tuya y sigue funcionando. Si necesitás algo, pagás la hora suelta.'],cui:['Cuidado',1,1,'Para una página. Control mensual, copia de seguridad y una hora de cambios.'],dia:['Al día',1,3,'Para tiendas y turnos. Control mensual y tres horas para precios, fotos y mejoras.'],apl:['Aplicación',3,4,'Para sistemas que usa tu equipo. Control semanal, copias diarias y cuatro horas de cambios.']}};
const plata=n=>'$\u00a0'+Math.round(n).toLocaleString('es-AR'),mensual=(id,v=PRE.PLAN)=>(PRE.M[id][1]+PRE.M[id][2])*v;
/* cuenta un presupuesto. tareas: {id:cantidad}; o: {hora, horas:{id:h}, propios:[[nombre,horas]], desc:%} */
function cuenta(tareas,o={}){const H=o.hora||PRE.HORA,it=Object.entries(tareas).filter(([,c])=>c>0).map(([id,c])=>{const t=PRE.T[id],h=(o.horas&&o.horas[id]!=null?o.horas[id]:t[1])*c;return{id,n:t[0],d:t[2],c,h,p:h*H}});for(const[n,h]of o.propios||[])if(n&&h>0)it.push({id:null,n,d:'',c:1,h,p:h*H});
 const sub=it.reduce((s,i)=>s+i.p,0),desc=Math.round(sub*(o.desc||0)/100),total=sub-desc,horas=it.reduce((s,i)=>s+i.h,0),grande=total>1500000,pagos=grande?[['Para empezar',.4],['Con la maqueta o el diseño aprobado',.3],['Antes de publicar',.3]]:[['Seña para empezar',.5],['Antes de publicar',.5]];
 let r=total;const pg=pagos.map(([n,f],i)=>{const v=i<pagos.length-1?Math.round(total*f):r;r-=v;return[n,v]});
 const guarda=['cat','mp','tur','dat'].some(k=>tareas[k]),enNet=tareas.pub||tareas.and,te=[];
 if(tareas.pub){te.push(['Dominio .com.ar',plata(8500)+' por año','Se paga en NIC Argentina, a tu nombre']);te.push(['Alojamiento',guarda?'$ 9.500 a $ 13.000 por mes':'Sin costo en páginas simples',guarda?'Donde se guardan los pedidos':'Si crece mucho, desde $ 9.500 por mes'])}
 if(tareas.and)te.push(['Cuenta de Google Play','US$ 25, una vez','Unos '+plata(Math.round(25*PRE.TARJETA/100)*100)+' al dólar tarjeta del 28/12']);
 return{it,sub,desc,total,horas,pagos:pg,sem:Math.max(1,Math.ceil(horas/(o.semana||PRE.SEMANA))),te}}
if(typeof module!=='undefined')module.exports={PRE,cuenta,mensual,plata};
