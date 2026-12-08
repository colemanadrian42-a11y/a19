(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function gr(){var rows=[].slice.call(document.querySelectorAll('.cs-row')),sw=0,s=0,best=null,bi=-1,h='';rows.forEach(function(r,i){var sc=Math.max(0,Math.min(100,+r.querySelector('.gr-s').value||0)),w=Math.max(0,+r.querySelector('.gr-w').value||0);s+=sc*w;sw+=w;if(best===null||w>best){best=w;bi=i;}});
 var a=sw?s/sw:0;$('gr-a').textContent=a.toFixed(1).replace('.0','');$('gr-l').textContent=a>=90?'A*':a>=80?'A':a>=70?'B':a>=60?'C':a>=50?'D':'E';
 rows.forEach(function(r,i){var sc=+r.querySelector('.gr-s').value||0,w=+r.querySelector('.gr-w').value||0;h+='<div class="'+(i===bi?'top':'')+'"><span>'+(r.querySelector('input[type=text]').value||'Subject')+'</span><i><b style="width:'+Math.min(100,sc)+'%"></b></i><span>'+(sw?Math.round(w/sw*100):0)+'%</span></div>';});$('gr-b').innerHTML=h;
 var nm=rows[bi]?rows[bi].querySelector('input[type=text]').value:'';$('gr-x').textContent=sw?'Your weighted average is '+a.toFixed(1)+'. '+nm+' carries the most weight, so a 10 point gain there lifts your average by about '+(10*best/sw).toFixed(1)+' points.':'Add a weight to at least one subject.';}
if($('gr-a')){[].slice.call(document.querySelectorAll('.cs-row input')).forEach(function(i){i.addEventListener('input',gr);});gr();}
var D=14,T=10,RS=1;function rv(){$('rv-dv').textContent=D;$('rv-tv').textContent=T;var days=[],study=0;for(var i=0;i<D;i++){var wd=i%7,rest=(RS>=1&&wd===6)||(RS>=2&&wd===3);days.push(rest?'o':'s');if(!rest)study++;}
 var learn=Math.max(1,Math.ceil(study*0.7)),per=T/learn,t=0,cells='',n=0;days.forEach(function(d,i){var lab,c;if(d==='o'){c='o';lab='rest';}else if(n<learn){var from=Math.floor(t)+1;t+=per;var to=Math.min(T,Math.floor(t));c='n';lab=to>=from?('T'+from+(to>from?'-'+to:'')):'T'+Math.min(T,from);n++;}else{c='r';lab='review';}cells+='<div class="'+c+'" style="animation-delay:'+(i*15)+'ms">'+lab+'</div>';});
 cells+='<div class="e">exam</div>';$('rv-c').innerHTML=cells;$('rv-x').textContent='About '+per.toFixed(1)+' topics per study day for '+learn+' days, then '+(study-learn)+' days of mixed review and past papers.'+(per>3?' That is a lot: start sooner if you can, or group related topics.':'');}
if($('rv-c')){$('rv-d').addEventListener('input',function(){D=+this.value;rv();});$('rv-t').addEventListener('input',function(){T=+this.value;rv();});[].slice.call(document.querySelectorAll('#rv-r button')).forEach(function(b){b.addEventListener('click',function(){RS=+b.dataset.v;[].slice.call(document.querySelectorAll('#rv-r button')).forEach(function(x){x.classList.toggle('on',x===b);});rv();});});rv();}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');}});},{threshold:.6});[].slice.call(document.querySelectorAll('.cs-chk li')).forEach(function(l){io.observe(l);});}else{[].slice.call(document.querySelectorAll('.cs-chk li')).forEach(function(l){l.classList.add('in');});}
})();
