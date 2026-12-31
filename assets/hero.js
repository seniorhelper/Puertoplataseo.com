(function(){var R=document.querySelector('[data-hx]');if(!R)return;
var D=JSON.parse(R.querySelector('[data-hx-items]').textContent),q=function(s){return R.querySelector(s)},rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var B=[].slice.call(R.querySelectorAll('[data-i]')),P=q('.hx-pause'),stage=q('.hx-stage'),i=0,t=0,last=0,vis=true,hold=rm,raf=0;
function mark(){B.forEach(function(b,n){b.setAttribute('aria-pressed',n===i?'true':'false')})}
function loop(ts){raf=0;if(last)t+=Math.min(64,ts-last);last=ts;if(t>=DUR){t=0;i=(i+1)%D.length;mark();start(D[i])}frame(t,D[i]);go()}
function go(){if(!raf&&vis&&!hold)raf=requestAnimationFrame(loop);else if(!vis||hold)last=0;R.classList.toggle('off',!vis||hold)}
function pick(n){i=n;t=0;last=0;mark();start(D[i]);if(rm){t=STILL;frame(t,D[i])}else{hold=false;pl();go()}}
function pl(){if(P){P.textContent=hold?'\u25B6':'\u275A\u275A';P.setAttribute('aria-label',hold?P.dataset.play:P.dataset.pause)}}
B.forEach(function(b,n){b.addEventListener('click',function(){pick(n);try{gtag('event','hero_demo',{item:n})}catch(e){}})});
if(P)P.addEventListener('click',function(){hold=!hold;pl();go()});
var DUR=8200,STILL=2600,C=q('#hxc'),G=q('#hxg'),G2=q('#hxg2'),svg=q('.hx-scene'),tag=q('.hx-tag'),toast=q('.hx-toast'),L=C.getTotalLength(),got=false;
function start(d){got=false;R.classList.remove('got');toast.classList.remove('on');tag.firstChild.textContent=d.q;tag.lastChild.textContent=d.w;toast.firstChild.textContent=d.h;toast.lastChild.textContent=d.m}
function xy(x,y){var m=svg.getScreenCTM(),b=stage.getBoundingClientRect();return[x*m.a+m.e-b.left,y*m.d+m.f-b.top]}
function frame(t){var k=Math.min(1,t/5000);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;var p=C.getPointAtLength(L*(.03+.94*k)),r=C.getPointAtLength(L*(.97-.94*k));
G.setAttribute('transform','translate('+p.x+' '+p.y+')');G2.setAttribute('transform','translate('+r.x+' '+r.y+')');
var a=xy(p.x,p.y),W=stage.clientWidth,w=tag.offsetWidth,x=a[0]-w-22;if(x<10)x=Math.min(W-w-10,Math.max(10,a[0]+22));tag.style.transform='translate('+x+'px,'+Math.max(8,a[1]+8)+'px)';tag.style.opacity=t<5100&&!rm?1:0;
if(t>=5000||rm){if(!got){got=true;R.classList.add('got')}toast.classList.add('on')}
var z=xy(1030,470);toast.style.left=Math.max(10,Math.min(W-toast.offsetWidth-10,z[0]))+'px';toast.style.top=(z[1]-toast.offsetHeight/2)+'px'}
new IntersectionObserver(function(e){vis=e[0].isIntersecting;go()}).observe(R);
document.addEventListener('visibilitychange',function(){vis=!document.hidden;go()});
addEventListener('resize',function(){frame(t,D[i])});
if(rm&&P)P.hidden=true;mark();pl();start(D[0]);t=rm?STILL:0;frame(t,D[0]);go();
})();
