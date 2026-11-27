<!doctype html><title>SF Tennis 404 PacMan</title>
<pre style="background:#000;color:#bbb;font:10px/1.2 monospace" id="log"></pre>
<canvas id="c" width=600 height=320 style="background:#000;border:1px solid #222;display:block"></canvas>
<script>
let cv=document.getElementById('c'),x=cv.getContext('2d'),log=document.getElementById('log');
let bx=300,by=160,vx=3,vy=2.5,px=10,py=120,ex=580,ey=120,scoreSF=0,score404=0,hits=0;
let pacX=300,pacY=100,pacD=0, dots=[];
for(let i=0;i<20;i++) dots.push({x:Math.random()*560+20,y:Math.random()*280+20,eaten:false});
function loop(){
 x.clearRect(0,0,600,320);
 // field
 x.strokeStyle='#111'; x.strokeRect(0,0,600,320);
 // pac-man dots = 810 Fake frisst 729 Echt
 dots.forEach(d=>{ if(!d.eaten){ x.fillStyle='#333'; x.fillRect(d.x,d.y,4,4); let dx=pacX-d.x,dy=pacY-d.y; if(Math.hypot(dx,dy)<12){ d.eaten=true; hits++; scoreSF++; log.textContent=`SF=${scoreSF} 404=${score404} Hits=${hits} PacDots=${dots.filter(o=>!o.eaten).length} | SF=9 innen 404=729 außen 810 Fake frisst 729 Echt | jo jo jo=3 atomlar 3*9=27 27*27=729`; } } });
 // pac-man = 729
 x.fillStyle='#00ff66'; x.beginPath(); x.arc(pacX,pacY,10,0.2*Math.PI+pacD,1.8*Math.PI+pacD); x.lineTo(pacX,pacY); x.fill();
 pacD+=0.15; pacX+=Math.cos(pacD*0.5)*0.8; pacY+=Math.sin(pacD*0.7)*0.8; if(pacX<10||pacX>590) pacD+=Math.PI; if(pacY<10||pacY>310) pacD+=Math.PI;
 // paddles = MB1 9 CENTRUM MB2 729 MAX
 x.fillStyle='#00aaff'; x.fillRect(px,py,8,60); // SF NET 9
 x.fillStyle='#ff0033'; x.fillRect(ex,ey,8,60); // 404.html 729
 // ball = SF+404 = 9+729=756
 bx+=vx; by+=vy;
 if(by<0||by>310) vy*=-1;
 if(bx<px+8 && by>py && by<py+60){ vx*=-1; scoreSF++; hits++; py+=(Math.random()-0.5)*20; log.textContent=`TREFFER SF NET 9 innen! SF=${scoreSF} 404=${score404} Hits=${hits} | SLI 21%+21%=42% jo1 | l iki l 1 l uc l`; }
 if(bx>ex-8 && by>ey && by<ey+60){ vx*=-1; score404++; hits++; ey+=(Math.random()-0.5)*20; log.textContent=`TREFFER 404.html 729 außen! SF=${scoreSF} 404=${score404} Hits=${hits} | RAID 2 Disks 9+729 jo2 SCSI 7 Geräte /7 jo3 | 810 Fake brennt 729 Echt trägt`; }
 if(bx<0||bx>600){ bx=300; by=160; vx=(Math.random()>0.5?3:-3); vy=(Math.random()-0.5)*4; }
 x.fillStyle='#fff'; x.fillRect(bx,by,8,8);
 requestAnimationFrame(loop);
}
log.textContent='SF Tennis vs 404.html + PacMan = SF=9 innen 404=729 außen = 9+729=756 Lauf PC real Raum | jo jo jo';
loop();
</script>
