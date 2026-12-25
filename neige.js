/* Neige sur le site : s'arrête toute seule après le 28 février 2027.
   Pour l'enlever avant : supprimer ce fichier et les balises <script src="/neige.js">. */
(function(){
  if(new Date()>=new Date(2027,2,1)||document.getElementById("neige"))return;
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  var c=document.createElement("canvas"),g=c.getContext("2d");
  if(!g)return;
  c.id="neige";c.setAttribute("aria-hidden","true");
  c.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:99991";
  document.body.appendChild(c);
  var W=0,H=0,F=[],last=0,raf=0;
  function flake(anyY){
    var p=Math.random();/* p = proximité : proche = plus gros et plus rapide */
    return{x:Math.random()*W,y:anyY?Math.random()*H:-12,r:1.2+p*2.6,v:22+p*42,
      s:8+Math.random()*16,w:.4+Math.random()*.7,t:Math.random()*6.3,
      a:.35+p*.45,star:p>.72,o:Math.random()*6.3,k:(Math.random()-.5)*.9};
  }
  function size(){
    var w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2);
    /* sur téléphone la barre d'adresse change la hauteur : on ne redessine pas tout */
    if(w===W&&Math.abs(h-H)<1)return;
    W=w;H=h;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
    var n=Math.max(24,Math.min(70,Math.round(W*H/15000)));
    while(F.length<n)F.push(flake(true));
    F.length=n;
  }
  function draw(now){
    raf=requestAnimationFrame(draw);
    var dt=Math.min((now-last)/1000,.05);last=now;
    g.clearRect(0,0,W,H);g.fillStyle=g.strokeStyle="#fff";g.lineCap="round";
    for(var i=0;i<F.length;i++){
      var f=F[i];f.t+=f.w*dt;f.y+=f.v*dt;f.o+=f.k*dt;
      if(f.y>H+12||f.x>W+40)f=F[i]=flake(false);
      var x=f.x+Math.sin(f.t)*f.s;
      g.globalAlpha=f.a;g.beginPath();
      if(f.star){
        var R=f.r*2;g.lineWidth=1.1;
        for(var b=0;b<6;b++){
          var A=f.o+b*Math.PI/3,C=Math.cos(A),S=Math.sin(A),mx=x+C*R*.55,my=f.y+S*R*.55;
          g.moveTo(x,f.y);g.lineTo(x+C*R,f.y+S*R);
          g.moveTo(mx,my);g.lineTo(mx+Math.cos(A+.9)*R*.38,my+Math.sin(A+.9)*R*.38);
          g.moveTo(mx,my);g.lineTo(mx+Math.cos(A-.9)*R*.38,my+Math.sin(A-.9)*R*.38);
        }
        g.stroke();
      }else{g.arc(x,f.y,f.r,0,6.3);g.fill()}
    }
  }
  function go(){cancelAnimationFrame(raf);if(!document.hidden){last=performance.now();raf=requestAnimationFrame(draw)}}
  size();addEventListener("resize",size);
  document.addEventListener("visibilitychange",go);go();
})();
