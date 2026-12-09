(function(){
"use strict";
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var red=matchMedia("(prefers-reduced-motion: reduce)").matches;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v))};

/* mostrador: fila de 4 que se abre en rejilla al bajar */
var dest=$("[data-dest]"),dcs=$$(".dc3");
function tick(){
  if(!dest||red||innerWidth<=900)return;
  var r=dest.getBoundingClientRect(),h=dest.offsetHeight-innerHeight,d=h>0?cl(-r.top/h,0,1):0,H=innerHeight;
  dcs.forEach(function(c,i){var k=i%4;
    if(i<4){var t=cl(d/.5,0,1);c.style.setProperty("--d",((1-t)*H*.18).toFixed(1));c.style.setProperty("--s",(1+(1-t)*.1).toFixed(3));}
    else{var u=cl((d-.25-k*.07)/.4,0,1);c.style.setProperty("--d",((1-u)*H*.5).toFixed(1));c.style.setProperty("--o",u.toFixed(3));}
  });
}
var pend=false;addEventListener("scroll",function(){if(!pend){pend=true;requestAnimationFrame(function(){pend=false;tick()})}},{passive:true});
addEventListener("resize",tick);tick();

/* carta: pestañas */
var tabs=$$(".tabs3 button"),pans=$$(".lista3");
tabs.forEach(function(b){b.addEventListener("click",function(){var i=b.dataset.t;
  tabs.forEach(function(x){x.setAttribute("aria-selected",x===b)});
  pans.forEach(function(p){p.hidden=p.dataset.p!==i});
})});

/* carta: foto que sigue al cursor */
var fl=$(".flota3"),fi=fl&&fl.querySelector("img"),mx=0,my=0,fx=0,fy=0,vivo=false;
function sig(){fx+=(mx-fx)*.18;fy+=(my-fy)*.18;fl.style.transform="translate("+(fx+30).toFixed(1)+"px,"+(fy-150).toFixed(1)+"px) rotate("+((mx-fx)*.04).toFixed(2)+"deg)";if(vivo)requestAnimationFrame(sig)}
if(fl&&!red&&matchMedia("(hover:hover)").matches){
  $$(".fila3").forEach(function(f){
    f.addEventListener("mouseenter",function(){fi.src=f.dataset.img;fl.classList.add("on");if(!vivo){vivo=true;fx=mx;fy=my;sig()}});
    f.addEventListener("mouseleave",function(){fl.classList.remove("on");vivo=false});
  });
  addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY},{passive:true});
}
})();
