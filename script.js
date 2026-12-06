
const langButton=document.getElementById('langSwitch');
let currentLang='fr';

function setLanguage(lang){
 currentLang=lang;
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';

 document.querySelectorAll('[data-fr][data-ar]').forEach(el=>{
   el.innerHTML=el.dataset[lang];
 });

 langButton.textContent=lang==='fr'?'العربية':'Français';
 langButton.setAttribute('aria-label',lang==='fr'?'Passer en arabe':'Passer en français');

 document.title=lang==='fr'
 ?'Groupe Scout Colonel Oumrane Amar | FJ Fraikat'
 :'فوج العقيد عمران عمار للكشافة الإسلامية الجزائرية';
}

langButton.addEventListener('click',()=>{
 setLanguage(currentLang==='fr'?'ar':'fr');
});

const menu=document.getElementById('menuBtn');
const links=document.getElementById('navLinks');

menu.addEventListener('click',()=>{
 const open=links.classList.toggle('open');
 menu.setAttribute('aria-expanded',open?'true':'false');
 menu.textContent=open?'×':'☰';
});

links.querySelectorAll('a').forEach(a=>{
 a.addEventListener('click',()=>{
  links.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.textContent='☰';
 });
});

const observer=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(entry.isIntersecting){
   entry.target.classList.add('show');
   observer.unobserve(entry.target);
  }
 });
},{threshold:.12});

document.querySelectorAll('.reveal').forEach(el=>{
 observer.observe(el);
});
