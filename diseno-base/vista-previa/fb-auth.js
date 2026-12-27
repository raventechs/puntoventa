// Vista previa del diseño: inicio de sesión simulado (no usa cuentas reales).
const q=new URLSearchParams(location.search);
const rol=q.get('rol')||'owner';
const USER=q.get('login')==='0'?null:(rol==='emp'?{uid:'emp1',email:'caja.martina@gmail.com',displayName:'Martina'}:{uid:'demo',email:'kiosco.sanmartin@gmail.com',displayName:'Kiosco San Martín'});
const auth={currentUser:USER};
export function getAuth(){return auth;}
export function onAuthStateChanged(a,cb){setTimeout(()=>cb(auth.currentUser),50);return()=>{};}
export async function signOut(){auth.currentUser=null;}
export class GoogleAuthProvider{}
export async function signInWithPopup(){throw new Error('Vista previa: sin inicio de sesión real');}
export async function signInWithEmailAndPassword(){throw new Error('Vista previa: sin inicio de sesión real');}
export async function createUserWithEmailAndPassword(){throw new Error('Vista previa: sin inicio de sesión real');}
