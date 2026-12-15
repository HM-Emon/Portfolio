(function(){
document.documentElement.classList.add('js');
var menu=document.querySelector('#menu'),nav=document.querySelector('#nav');

// mobile menu
menu.hidden=false;
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=function(){setMenu(!nav.classList.contains('open'))};


var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function onView(els,fn){
 if(!('IntersectionObserver' in window)){els.forEach(fn);return}
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn(e.target);o.unobserve(e.target)}})},{threshold:.3});
 els.forEach(function(x){o.observe(x)});
}

// counters count up when they scroll into view
onView([].slice.call(document.querySelectorAll('[data-count]')),function(n){
 var to=+n.dataset.count;if(reduce)return;
 var t0=null;n.textContent=0;
 requestAnimationFrame(function f(t){t0=t0||t;var p=Math.min(1,(t-t0)/1100);n.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)});
});

// running bars grow when they scroll into view
onView([].slice.call(document.querySelectorAll('.runs')),function(r){r.classList.add('go')});

// skyline: tooltip on hover, focus or tap, plus a gentle sideways shift
var sky=document.querySelector('#skyline'),tip=document.querySelector('#tip'),hero=document.querySelector('.hero');
if(sky&&tip){
 var place=function(x,y){var r=hero.getBoundingClientRect(),w=tip.offsetWidth;
  tip.style.left=Math.max(10,Math.min(x-r.left-w/2,r.width-w-10))+'px';
  tip.style.top=Math.max(10,y-r.top-tip.offsetHeight-16)+'px'};
 var show=function(s,x,y){tip.innerHTML='<strong>'+s.dataset.title+'</strong>'+s.dataset.tip;tip.hidden=false;place(x,y)};
 [].slice.call(sky.querySelectorAll('.spot')).forEach(function(s){
  s.addEventListener('pointerenter',function(e){show(s,e.clientX,e.clientY)});
  s.addEventListener('pointermove',function(e){place(e.clientX,e.clientY)});
  s.addEventListener('pointerleave',function(e){if(e.pointerType!=='touch')tip.hidden=true});
  s.addEventListener('focus',function(){var b=s.getBoundingClientRect();show(s,b.left+b.width/2,b.top+b.height*.3)});
  s.addEventListener('blur',function(){tip.hidden=true});
 });
 document.addEventListener('pointerdown',function(e){if(!e.target.closest('.spot'))tip.hidden=true});
 if(!reduce)hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();sky.style.transform='translateX('+(-((e.clientX-r.left)/r.width-.5)*18)+'px)'});
}

// research diagram: highlight the paths and explain the part
var cap=document.querySelector('#cap');
if(cap){
 var nodes=[].slice.call(document.querySelectorAll('.node'));
 var lit=function(n,on){n.dataset.paths.split(',').forEach(function(id){document.getElementById(id).classList.toggle('hot',on)})};
 nodes.forEach(function(n){
  var go=function(){lit(n,true);cap.innerHTML='<strong>'+n.dataset.title+'.</strong> '+n.dataset.tip};
  var stop=function(){lit(n,false);cap.textContent=cap.dataset.default};
  n.addEventListener('pointerenter',go);n.addEventListener('pointerleave',stop);n.addEventListener('focus',go);n.addEventListener('blur',stop);
 });
}

// fade the experience cards in once (Experience page only)
var el=document.querySelector('.reveal');
if(el&&'IntersectionObserver' in window){
 el.classList.add('wait');
 var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){el.classList.remove('wait');io.disconnect()}});
 io.observe(el);
}

// contact form (Contact page only, Netlify Forms)
var form=document.querySelector('form'),status=document.querySelector('#status');
if(form)form.onsubmit=function(e){
 e.preventDefault();
 var btn=form.querySelector('.btn');btn.disabled=true;status.textContent='Sending...';
 fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()})
 .then(function(r){if(!r.ok)throw 0;form.reset();status.textContent='Message sent. Thank you.'})
 .catch(function(){status.textContent='Your message was not sent. Please email hmemon@duck.com instead.'})
 .then(function(){btn.disabled=false});
};
})();
