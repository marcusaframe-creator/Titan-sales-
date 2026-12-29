const $=id=>document.getElementById(id);
function calc(){const t=+$('t').value,r=+$('r').value,c=+$('c').value,n=Math.ceil(t*100/r);
$('tv').textContent=t;$('rv').textContent=r+'%';$('cv').textContent=c+'%';
$('out').textContent=n+' conversations from '+Math.ceil(n*100/c)+' leads'}
['t','r','c'].forEach(i=>$(i).addEventListener('input',calc));calc();
if('IntersectionObserver' in window){document.documentElement.classList.add('js');
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));
document.querySelectorAll('.reveal').forEach(s=>o.observe(s))}
