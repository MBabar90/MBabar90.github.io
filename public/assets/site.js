/* ApexPaths mock-up R2 page script. No framework, no network. Switcher, steppers, tabs, TOC, copy email, menu Esc. */
(function(){
var d=document.documentElement,motion=d.classList.contains('motion');
function tabs(list,onSel){var t=[].slice.call(list.querySelectorAll('[role=tab]'));
 function sel(i,focus){t.forEach(function(x,j){var s=j===i;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1});if(focus)t[i].focus();onSel(i)}
 t.forEach(function(x,i){x.addEventListener('click',function(){sel(i);list.dispatchEvent(new Event('user'))});
  x.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;
   if(e.key==='Home'){e.preventDefault();sel(0,true)}else if(e.key==='End'){e.preventDefault();sel(t.length-1,true)}
   else if(n){e.preventDefault();sel((i+n+t.length)%t.length,true);list.dispatchEvent(new Event('user'))}})});
 return {sel:sel,tabs:t}}
var narrow=matchMedia('(max-width:700px)'),wide=matchMedia('(min-width:901px)');
function toc(){[].forEach.call(document.querySelectorAll('.legal details.toc'),function(t){t.open=wide.matches})}
if(wide.addEventListener){wide.addEventListener('change',toc)}toc();
/* home hero switcher */
var hero=document.querySelector('.hero'),sw=document.querySelector('.switch'),stopped=!motion,timer=null,cur=0,count=0,H=null;
if(sw){var panels=[].slice.call(document.querySelectorAll('.panel')),meshes=[].slice.call(document.querySelectorAll('.hero .mesh')),trl=[].slice.call(document.querySelectorAll('.trails path'));
 H=tabs(sw,function(i){cur=i;panels.forEach(function(p,j){p.classList.toggle('on',j===i)});meshes.forEach(function(m,j){m.classList.toggle('on',j===i)});trl.forEach(function(p,j){p.classList.toggle('on',j===i)})});
 var N=H.tabs.length;
 var hpp=null;var hlab=function(){if(hpp){hpp.textContent=stopped?'Play':'Pause';hpp.setAttribute('aria-label',stopped?'Play the automatic app preview':'Pause the automatic app preview')}};
 var stop=function(){stopped=true;clearTimeout(timer);timer=null;H.tabs.forEach(function(t){t.classList.remove('run')});hlab()};
 var tick=function(){if(stopped)return;H.tabs.forEach(function(t){t.classList.remove('run')});void sw.offsetWidth;H.tabs[cur].classList.add('run');
  timer=setTimeout(function(){count++;if(count>=N){H.sel(0);stop();return}H.sel((cur+1)%N);tick()},4600)};
 sw.addEventListener('user',stop);
 if(motion){hpp=document.createElement('button');hpp.type='button';hpp.className='pp pp-hero';sw.parentNode.insertBefore(hpp,sw.nextSibling);hlab();
  hpp.addEventListener('click',function(){if(stopped){stopped=false;count=0;clearTimeout(timer);timer=null;hlab();tick()}else stop()})}
 H.tabs.forEach(function(t,i){t.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){stop();H.sel(i)}})});
 var spot=document.querySelector('.spot');
 if(motion&&matchMedia('(pointer:fine)').matches&&spot){var tx=0,ty=0,x=0,y=0,raf=0;
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;hero.classList.add('lit');if(!raf)raf=requestAnimationFrame(loop)});
  hero.addEventListener('pointerleave',function(){hero.classList.remove('lit')});
  var loop=function(){x+=(tx-x)*.12;y+=(ty-y)*.12;spot.style.transform='translate('+x+'px,'+y+'px)';raf=Math.abs(tx-x)+Math.abs(ty-y)>.5?requestAnimationFrame(loop):0}}}
/* steppers */
function Story(el){var steps=[].slice.call(el.querySelectorAll('.step')),scenes=[].slice.call(el.querySelectorAll('.scene')),box=el.querySelector('.scenes'),home=box.parentNode,i=0,tm=null,played=false,playing=false,pp=null;
 function sync(){if(pp){pp.textContent=playing?'Pause':'Play';pp.setAttribute('aria-label',playing?'Pause the automatic steps':'Play the automatic steps')}}
 function place(){if(narrow.matches){steps[i].parentNode.appendChild(box)}else if(box.parentNode!==home){home.appendChild(box)}}
 function go(n){i=n;steps.forEach(function(s,j){if(j===n)s.setAttribute('aria-current','step');else s.removeAttribute('aria-current');s.classList.toggle('done',j<n);s.classList.remove('run')});scenes.forEach(function(s,j){s.classList.toggle('on',j===n)});place()}
 function halt(){clearTimeout(tm);playing=false;steps.forEach(function(s){s.classList.remove('run')});sync()}
 function run(){if(!motion)return;played=true;playing=true;sync();steps[i].classList.remove('run');void el.offsetWidth;steps[i].classList.add('run');tm=setTimeout(function(){if(i<steps.length-1){go(i+1);run()}else halt()},3200)}
 steps.forEach(function(s,j){s.addEventListener('click',function(){halt();played=true;go(j)})});
 var sf=el.querySelector('.sfoot');
 if(motion&&sf){pp=document.createElement('button');pp.type='button';pp.className='pp';sf.insertBefore(pp,sf.firstChild);sync();
  pp.addEventListener('click',function(){if(playing)halt();else{if(i>=steps.length-1)go(0);run()}})}
 var rp=el.querySelector('.replay');if(rp)rp.addEventListener('click',function(){halt();go(0);run()});
 if(narrow.addEventListener)narrow.addEventListener('change',place);place();
 return {start:function(){if(!played){go(0);run()}},halt:halt}}
var stories={};[].forEach.call(document.querySelectorAll('[data-story]'),function(el){stories[el.id]=Story(el)});
var st=document.querySelector('.stabs');
if(st){var sp=[].slice.call(document.querySelectorAll('.show [data-story]'));
 tabs(st,function(i){sp.forEach(function(p,j){var on=j===i;p.classList.toggle('on',on);if(!on)stories[p.id].halt()});stories[sp[i].id].start()})}
/* reveals and autoplay start */
if('IntersectionObserver' in window&&motion){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){var t=e.target;
  if(t===hero){t.classList.toggle('vis',e.isIntersecting);if(H){if(e.isIntersecting&&!stopped&&!timer)tick();else if(!e.isIntersecting){clearTimeout(timer);timer=null}}}
  else if(t.hasAttribute('data-story')){if(e.isIntersecting&&t.classList.contains('on'))stories[t.id].start()}
  else if(e.isIntersecting){t.classList.add('in');io.unobserve(t)}})},{rootMargin:'0px 0px -10% 0px',threshold:.15});
 [].forEach.call(document.querySelectorAll('[data-r],[data-story]'),function(x){io.observe(x)});if(hero)io.observe(hero)}
else{[].forEach.call(document.querySelectorAll('[data-r]'),function(x){x.classList.add('in')});if(hero)hero.classList.add('vis')}
/* menus: Esc closes, focus returns */
[].forEach.call(document.querySelectorAll('details.menu,details.drop'),function(m){m.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus()}})});
document.addEventListener('click',function(e){[].forEach.call(document.querySelectorAll('details.menu[open],details.drop[open]'),function(m){if(!m.contains(e.target))m.open=false})});
/* copy email */
[].forEach.call(document.querySelectorAll('[data-copy-email]'),function(b){b.addEventListener('click',function(){var t=b.getAttribute('data-copy-email'),l=b.querySelector('.cl')||b,o=l.textContent;
 function done(){l.textContent='Copied';setTimeout(function(){l.textContent=o},1800)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,done)}else done()})});
})();
