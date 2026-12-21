// language: ?lang=fr or ?lang=en, else the last choice made on this device, else the language of the browser
const QS=new URLSearchParams(location.search);
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const LANG=(l=>l==='en'||l==='fr'?l:String(navigator.language||'fr').toLowerCase().startsWith('fr')?'fr':'en')(String(QS.get('lang')||LS.get('v7lang')||'').toLowerCase());
const L=(fr,en)=>LANG==='en'?en:fr;
// the page is written in French; each element that has an English version carries it in data-en
if(LANG==='en'){document.documentElement.lang='en';document.title='The race to platform 7';document.querySelectorAll('[data-en]').forEach(e=>{e.innerHTML=e.dataset.en});document.querySelectorAll('[data-en-ph]').forEach(e=>{e.placeholder=e.dataset.enPh;e.setAttribute('aria-label',e.dataset.enPh)})}
document.querySelectorAll('.lang button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.l===LANG);b.onclick=()=>{if(b.dataset.l===LANG)return;LS.set('v7lang',b.dataset.l);const u=new URL(location.href);u.searchParams.set('lang',b.dataset.l);if(!b.closest('.in-gate'))u.searchParams.set('nointro','1');location.replace(u)}});
// three.js r160, served from the vendor/ folder (see the import map above)
let THREE,Sky,mergeGeometries;
try{THREE=await import('three');({Sky}=await import('three/addons/objects/Sky.js'));({mergeGeometries}=await import('three/addons/utils/BufferGeometryUtils.js'))}catch(e){document.getElementById('load').textContent=L('Chargement impossible : vérifiez la connexion internet, puis rechargez la page.','Loading failed: check your internet connection, then reload the page.');throw e}
// the human model for the characters: the copy next to this page, else the one of the three.js project; if neither loads, the game falls back on simple figures
let XB=null,SkelClone=null;
try{const{GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');SkelClone=(await import('three/addons/utils/SkeletonUtils.js')).clone;document.getElementById('load').textContent=L('Chargement des personnages…','Loading the characters…');for(const u of['Xbot.glb','https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/models/gltf/Xbot.glb','https://threejs.org/examples/models/gltf/Xbot.glb']){try{XB=await Promise.race([new GLTFLoader().loadAsync(u),new Promise((_,r)=>setTimeout(()=>r(new Error('délai dépassé')),9000))]);if(XB&&XB.animations&&XB.animations.length)break;XB=null}catch(e){XB=null}}if(!XB)console.warn('Personnages simplifiés : le modèle n’a pas pu être chargé.')}catch(e){XB=null;console.warn('Personnages simplifiés :',e&&e.message)}
