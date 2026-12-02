var pages=["home","about","projects","experience","contact"];
function show(){
  var h=(location.hash||"#home").slice(1);
  if(pages.indexOf(h)<0)h="home";
  pages.forEach(function(p){
    document.getElementById(p).classList.toggle("active",p===h);
  });
  document.querySelectorAll("nav a").forEach(function(a){
    a.classList.toggle("on",a.dataset.p===h);
  });
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",show);show();

var THEMES=["green","cyan","purple","amber","light"];
var root=document.documentElement;
try{var t=localStorage.getItem("theme");if(THEMES.indexOf(t)>=0)root.dataset.theme=t;}catch(e){}
document.getElementById("theme").onclick=function(){
  var n=THEMES[(THEMES.indexOf(root.dataset.theme)+1)%THEMES.length];
  root.dataset.theme=n;
  try{localStorage.setItem("theme",n);}catch(e){}
};

document.getElementById("send").onclick=function(){
  var v=function(i){return document.getElementById(i).value.trim();};
  var body="Name: "+v("n")+"\nEmail: "+v("e")+"\n\n"+v("m");
  location.href="mailto:israt.j.eva26@gmail.com?subject="+encodeURIComponent(v("s")||"Portfolio message")+"&body="+encodeURIComponent(body);
};