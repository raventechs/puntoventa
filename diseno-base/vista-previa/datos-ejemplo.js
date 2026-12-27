// Datos de ejemplo inventados para la vista previa del diseño (no son de ningún cliente).
const TZ='America/Argentina/Buenos_Aires';
const f=d=>new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(d);
const DIA=864e5,now=Date.now();
const ts=ms=>({__ts:ms});
const ventas={};let n=0;
const medios=['efectivo','mp','debito','efectivo','transferencia','credito','mp','efectivo'];
const desc=['Gaseosa 2,25 L','Cigarrillos','Alfajores x3','Recarga SUBE','Yerba 1 kg','Pan lactal','Galletitas','Cerveza x2','Fiambre 250 g','Leche'];
const base=[61800,74300,52900,88400,69100,95700,0];
for(let d=6;d>=0;d--){
  const dia=f(new Date(now-d*DIA));const cant=d===0?9:7+((d*3)%5);
  let resto=d===0?71400:base[6-d];
  for(let i=0;i<cant;i++){
    const imp=i===cant-1?Math.max(800,resto):Math.round((resto/(cant-i))*(0.6+((i*7)%9)/10)/100)*100;resto-=imp;
    const ms=now-d*DIA-(cant-i)*37*60000;
    ventas['v'+(n++)]={negocioId:i%3===0?'n2':'n1',ownerUid:'demo',empleadoUid:i%2?'emp1':'demo',empleadoNombre:i%2?'martina':'kiosco.sanmartin',importe:Math.max(imp,500),medio:medios[(i+d)%medios.length],descripcion:desc[(i+d)%desc.length],fecha:dia,hora:new Date(ms).toLocaleTimeString('es-AR',{timeZone:TZ,hour:'2-digit',minute:'2-digit'}),createdAt:ts(ms)};
  }
}
const gastos={};
[[0,'Proveedor bebidas',18500],[0,'Bolsas',2400],[1,'Luz',31200],[3,'Proveedor golosinas',22700]].forEach(([d,t,i],k)=>{gastos['g'+k]={ownerUid:'demo',negocioId:'n1',descripcion:t,importe:i,categoria:'Proveedores',fecha:f(new Date(now-d*DIA)),createdAt:ts(now-d*DIA-3600000)};});
export default {
  usuarios:{
    demo:{uid:'demo',email:'kiosco.sanmartin@gmail.com',rol:'owner',modo:'multi',plan:'avanzada',banned:false,status:'active',features:{limiteNegocios:3,catalogo:true,tablero:true},createdAt:ts(now-90*DIA)},
    emp1:{uid:'emp1',email:'caja.martina@gmail.com',rol:'employee',estado:'aprobado',negocioId:'n1',ownerUid:'demo',nombre:'Martina'}
  },
  negocios:{
    n1:{nombre:'Kiosco San Martín',tipo:'Kiosco',icon:'🏪',ownerUid:'demo',ownerEmail:'kiosco.sanmartin@gmail.com',createdAt:ts(now-90*DIA)},
    n2:{nombre:'Sucursal Centro',tipo:'Kiosco',icon:'🏬',ownerUid:'demo',ownerEmail:'kiosco.sanmartin@gmail.com',createdAt:ts(now-40*DIA)}
  },
  empleados:{
    e1:{uid:'emp1',nombre:'Martina',email:'caja.martina@gmail.com',ownerUid:'demo',negocioId:'n1',estado:'aprobado',createdAt:ts(now-30*DIA)},
    e2:{uid:'emp2',nombre:'Lucas',email:'lucas.caja@gmail.com',ownerUid:'demo',negocioId:'n2',estado:'aprobado',createdAt:ts(now-20*DIA)}
  },
  ventas,gastos,
  clientes:{
    c1:{tipo:'cc',nombre:'Don Carlos (vecino)',telefono:'',saldo:12400,ownerUid:'demo',negocioId:'n1',movs:[],createdAt:ts(now-10*DIA)},
    c2:{tipo:'cc',nombre:'Taller Rubén',telefono:'',saldo:5600,ownerUid:'demo',negocioId:'n1',movs:[],createdAt:ts(now-5*DIA)}
  }
};
