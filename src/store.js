import {firebaseConfig} from './config.js';
export const demo = !firebaseConfig;
const key='maaf3-demo-v1';
let local=demo?JSON.parse(localStorage.getItem(key)||'{}'):{};
let db,auth,F,A;
export async function init(){if(demo)return; F=await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js'); A=await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js'); const {initializeApp}=await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'); const app=initializeApp(firebaseConfig);db=F.getFirestore(app);auth=A.getAuth(app);}
export async function login(email,password){if(demo)return {uid:'demo'};return (await A.signInWithEmailAndPassword(auth,email,password)).user;}
export async function logout(){if(!demo)await A.signOut(auth);}
export async function membership(t,u){if(demo)return {role:'admin'};const s=await F.getDoc(F.doc(db,'empresas',t,'membros',u));if(!s.exists())throw Error('Sem acesso a esta empresa');return s.data();}
export async function list(t,c){if(demo)return Object.values(local[t]?.[c]||{});return (await F.getDocs(F.collection(db,'empresas',t,c))).docs.map(d=>({...d.data(),id:d.id}));}
export async function save(t,c,data){const id=data.id||crypto.randomUUID();const row={...data,id};if(demo){local[t]??={};local[t][c]??={};local[t][c][id]=row;localStorage.setItem(key,JSON.stringify(local));}else await F.setDoc(F.doc(db,'empresas',t,c,id),row);return row;}
