const menu=document.querySelector('.menu');const nav=document.querySelector('nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}

const still=matchMedia('(prefers-reduced-motion: reduce)');
const photo=document.querySelector('.hero img');
if(photo){
 const set=document.body.classList.contains('tsk')?[['applicants','Applicants in a waiting room'],['advisory','An adviser discussing a checklist'],['office-concept','Office entrance']]:[['construction-hero','Construction site overlooking Kampala'],['site-planning','Builders reviewing drawings'],['building-concept','Commercial building concept']];
 let i=0;
 document.querySelectorAll('.switch button').forEach((button,k)=>button.onclick=()=>{
 i=(i+(k?1:2))%3;
 photo.src='assets/'+set[i][0]+'.png';
 photo.alt=set[i][1];
 document.querySelector('.switch span').textContent='0'+(i+1)+' / 03';
 if(!still.matches)photo.animate([{opacity:.25,transform:'scale(1.09)'},{opacity:1,transform:'scale(1)'}],{duration:850,easing:'ease-out'});
 });
}
if(!still.matches && 'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){io.unobserve(e.target);e.target.animate([{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'none'}],{duration:720,easing:'cubic-bezier(.2,.7,.2,1)'})}
 }));
 document.querySelectorAll('h2,.step,.service-row,.detail,.info-list div,.feature img,.image-story img').forEach(el=>io.observe(el));
}
