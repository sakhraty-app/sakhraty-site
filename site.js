var b=document.getElementById('bg'),m=document.getElementById('mn');
b.onclick=function(){var o=m.classList.toggle('open');b.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
m.addEventListener('click',function(e){if(e.target.tagName!='A')return});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll('.reveal').forEach(function(x){io.observe(x)});
var h=document.querySelector('.hero'),tp=document.querySelector('.top'),tk=false;
addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){var y=scrollY;if(h)h.style.setProperty('--py',(y*.3)+'px');tp.classList.toggle('sc',y>8);tk=false})},{passive:true});
