// Animated neon particles and connecting energy lines
(()=>{const c=document.getElementById('neon-canvas');if(!c)return;const x=c.getContext('2d');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const colors=['0,247,255','161,0,255','255,0,200'];let w=0,h=0,points=[],raf=0;
function resize(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);const n=Math.min(85,Math.max(32,Math.floor(w/16)));points=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.42,vy:(Math.random()-.5)*.42,r:Math.random()*1.8+.6,p:Math.random()*6.28,color:colors[Math.floor(Math.random()*3)]}));}
function draw(t=0){x.clearRect(0,0,w,h);points.forEach((a,i)=>{if(!reduced){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;}const pulse=.65+.35*Math.sin(t*.0015+a.p);x.beginPath();x.arc(a.x,a.y,a.r*pulse,0,Math.PI*2);x.fillStyle=`rgba(${a.color},${.75*pulse})`;x.shadowBlur=14;x.shadowColor=`rgb(${a.color})`;x.fill();x.shadowBlur=0;for(let j=i+1;j<points.length;j++){const b=points[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<125){x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.strokeStyle=`rgba(0,247,255,${(1-d/125)*.14})`;x.lineWidth=.7;x.stroke();}}});if(!reduced)raf=requestAnimationFrame(draw);}
resize();draw();addEventListener('resize',()=>{cancelAnimationFrame(raf);resize();draw();});})();

// Glowing dot cursor with a smooth trailing ring
(()=>{const dot=document.querySelector('.cursor-dot'),ring=document.querySelector('.cursor-ring');if(!dot||!ring||matchMedia('(pointer:coarse)').matches)return;let x=0,y=0,rx=0,ry=0;addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;dot.style.left=x+'px';dot.style.top=y+'px';});function follow(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(follow);}follow();document.querySelectorAll('a,button,.card').forEach(el=>{el.addEventListener('mouseenter',()=>ring.classList.add('active'));el.addEventListener('mouseleave',()=>ring.classList.remove('active'));});})();

// Tap/click ripple effect for mouse and touch screens
document.addEventListener('pointerdown',e=>{const r=document.createElement('span');r.className='ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),750);});

// Interactive 3D card tilt
document.querySelectorAll('.card').forEach(card=>{card.addEventListener('pointermove',e=>{if(matchMedia('(pointer:coarse)').matches)return;const b=card.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top;card.style.transform=`perspective(900px) rotateX(${(py-b.height/2)/18}deg) rotateY(${(b.width/2-px)/18}deg) translateZ(8px)`;});card.addEventListener('pointerleave',()=>card.style.transform='');});

// Reveal cards as they enter view
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.card,.section-title,.intro').forEach(el=>{el.classList.add('reveal');revealObserver.observe(el);});

// Animate educational percentages and progress bars
const scoreObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;const card=e.target,score=card.querySelector('.score'),bar=card.querySelector('.meter span'),value=Math.max(0,Math.min(100,Number(score.dataset.score)||0));bar.style.width=value+'%';let n=0;const step=Math.max(1,Math.ceil(value/60));const timer=setInterval(()=>{n=Math.min(value,n+step);score.textContent=n+'%';if(n>=value)clearInterval(timer);},20);scoreObserver.unobserve(card);}),{threshold:.35});
document.querySelectorAll('.education-card').forEach(card=>scoreObserver.observe(card));
