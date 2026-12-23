/* Loads the JSON content, then starts the app. Needs http(s): GitHub Pages, or a local server (see README). */
(function(){
  var files=["site","objects","projects","invisible-layer","impact","timeline","community","pages","popups"];
  function fail(e){
    var el=document.getElementById("load");
    if(el){el.style.opacity=1;el.innerHTML='<div style="max-width:34rem;padding:1.5rem;font-size:1rem;text-align:left"><b>Could not load the site content.</b><br>If you opened index.html by double-clicking it, run a local server instead (see README.md), or deploy to GitHub Pages.<br><small>'+(e&&e.message||e)+'</small></div>';}
    if(window.console)console.error(e);
  }
  Promise.all(files.map(function(f){
    return fetch("content/"+f+".json").then(function(r){if(!r.ok)throw new Error("content/"+f+".json: "+r.status);return r.json();});
  })).then(function(d){
    window.CONTENT={};files.forEach(function(f,i){window.CONTENT[f==="invisible-layer"?"invisible":f]=d[i];});
    window.CONTENT.objects=window.CONTENT.objects;
    var s=document.createElement("script");s.src="assets/js/app.js";s.onerror=function(){fail("Could not load assets/js/app.js")};document.body.appendChild(s);
  }).catch(fail);
})();
