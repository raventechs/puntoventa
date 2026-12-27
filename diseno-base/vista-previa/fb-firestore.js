// Vista previa del diseño: base de datos simulada EN MEMORIA, con datos de ejemplo. No lee ni escribe nada real.
import SEED from './datos-ejemplo.js?v=3';
export class Timestamp{constructor(ms){this._ms=ms;this.seconds=Math.floor(ms/1000);this.nanoseconds=0;}
  toMillis(){return this._ms;} toDate(){return new Date(this._ms);} static now(){return new Timestamp(Date.now());}
  static fromDate(d){return new Timestamp(d.getTime());} static fromMillis(m){return new Timestamp(m);}}
const store={};
const fix=v=>{if(v&&typeof v==='object'){if('__ts' in v)return new Timestamp(v.__ts);if(Array.isArray(v))return v.map(fix);const o={};for(const k in v)o[k]=fix(v[k]);return o;}return v;};
for(const c in SEED){store[c]={};for(const id in SEED[c])store[c][id]=fix(SEED[c][id]);}
let seq=1;const nid=()=>'id'+(Date.now().toString(36))+(seq++);
const clone=o=>{if(o instanceof Timestamp)return o;if(Array.isArray(o))return o.map(clone);if(o&&typeof o==='object'){const r={};for(const k in o)r[k]=clone(o[k]);return r;}return o;};
const getP=(o,p)=>p.split('.').reduce((a,k)=>a==null?undefined:a[k],o);
const cmpv=v=>v instanceof Timestamp?v.toMillis():v;
export function getFirestore(){return {};}
export function collection(db,...p){return {kind:'col',path:p.join('/')};}
export function doc(a,...p){if(a&&a.kind==='col'){return {kind:'doc',col:a.path,id:p[0]||nid()};}const s=p.join('/').split('/');const id=s.pop();return {kind:'doc',col:s.join('/'),id};}
const col=n=>store[n]||(store[n]={});
export function where(f,op,v){return {t:'w',f,op,v};}
export function orderBy(f,d){return {t:'o',f,d:d||'asc'};}
export function limit(n){return {t:'l',n};}
export function query(c,...cs){return {kind:'q',path:c.path,cs:(c.cs||[]).concat(cs)};}
function test(d,w){const x=cmpv(getP(d,w.f)),v=cmpv(w.v);switch(w.op){case'==':return x===v;case'!=':return x!==v;case'<':return x<v;case'<=':return x<=v;case'>':return x>v;case'>=':return x>=v;case'in':return v.includes(x);case'array-contains':return Array.isArray(x)&&x.includes(v);default:return true;}}
function run(q){let r=Object.entries(col(q.path)).map(([id,d])=>({id,d}));const cs=q.cs||[];
  cs.filter(c=>c.t==='w').forEach(w=>{r=r.filter(e=>test(e.d,w));});
  cs.filter(c=>c.t==='o').reverse().forEach(o=>{r.sort((a,b)=>{const x=cmpv(getP(a.d,o.f)),y=cmpv(getP(b.d,o.f));const s=x<y?-1:x>y?1:0;return o.d==='desc'?-s:s;});});
  const l=cs.find(c=>c.t==='l');if(l)r=r.slice(0,l.n);return r;}
const snapDoc=(c,id)=>{const d=col(c)[id];return {id,ref:{kind:'doc',col:c,id},exists:()=>d!==undefined,data:()=>d===undefined?undefined:clone(d),get:f=>d&&getP(d,f)};};
const snapQ=q=>{const docs=run(q).map(e=>snapDoc(q.path,e.id));return {docs,size:docs.length,empty:!docs.length,forEach:f=>docs.forEach(f),docChanges:()=>docs.map(d=>({type:'added',doc:d}))};};
export async function getDoc(r){return snapDoc(r.col,r.id);}
export async function getDocs(q){return snapQ(q.kind==='col'?{path:q.path,cs:[]}:q);}
export function onSnapshot(r,cb){setTimeout(()=>{try{cb(r.kind==='doc'?snapDoc(r.col,r.id):snapQ(r.kind==='col'?{path:r.path,cs:[]}:r));}catch(e){console.error(e);}},30);return()=>{};}
const INC=Symbol('inc');
export function increment(n){return {[INC]:n};}
export function serverTimestamp(){return Timestamp.now();}
function apply(base,data){const o=clone(base||{});for(const k in data){const v=data[k];const ks=k.split('.');let t=o;for(let i=0;i<ks.length-1;i++)t=t[ks[i]]||(t[ks[i]]={});const last=ks[ks.length-1];t[last]=v&&v[INC]!==undefined?(Number(t[last])||0)+v[INC]:v;}return o;}
export async function addDoc(c,data){const id=nid();col(c.path)[id]=apply({},data);return {kind:'doc',col:c.path,id};}
export async function setDoc(r,data,opt){col(r.col)[r.id]=apply(opt&&opt.merge?col(r.col)[r.id]:{},data);}
export async function updateDoc(r,data){col(r.col)[r.id]=apply(col(r.col)[r.id],data);}
export async function deleteDoc(r){delete col(r.col)[r.id];}
export function writeBatch(){const ops=[];return {set:(r,d,o)=>ops.push(()=>setDoc(r,d,o)),update:(r,d)=>ops.push(()=>updateDoc(r,d)),delete:r=>ops.push(()=>deleteDoc(r)),commit:async()=>{for(const f of ops)await f();}};}
