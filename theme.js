(function(){
var h=document.documentElement,S=(typeof SITE!=="undefined"?SITE:{}),m;
h.dataset.theme=S.theme||"navy";
h.dataset.mode="light";
var C={navy:"#14284b",green:"#0f4c3a",crimson:"#7a1020",purple:"#3b1f6b",orange:"#b34700",black:"#111827"};
document.addEventListener("DOMContentLoaded",function(){var t=document.querySelector('meta[name="theme-color"]');if(t)t.content=C[S.theme||"navy"]||"#14284b"});
})();
