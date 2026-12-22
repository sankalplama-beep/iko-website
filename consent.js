/* Visitor counting for ikotrinity.com. Google Analytics loads only after a visitor accepts. */
(function(){
  var ID="G-1MVMW64HQN";             /* Google Analytics code, starts with G- */
  if(!/^G-[A-Z0-9]+$/.test(ID)) return;
  var KEY="iko-analytics", off="ga-disable-"+ID;
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function load(){
    window[off]=false;
    if(window.gtag) return;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){dataLayer.push(arguments)};
    gtag("js",new Date());gtag("config",ID);
    var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(s);
  }
  function clear(){
    window[off]=true;
    document.cookie.split(";").forEach(function(c){var n=c.split("=")[0].trim();
      if(/^_ga/.test(n)) ["",";domain="+location.hostname,";domain=."+location.hostname].forEach(function(d){document.cookie=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/"+d})});
  }
  function ask(){
    if(document.querySelector(".consent")) return;
    var b=document.createElement("section");b.className="consent";b.setAttribute("aria-label","Cookies");
    b.innerHTML='<p>We would like to use Google Analytics cookies to see how people find and use this site. <a href="/privacy">Privacy</a></p><div><button type="button" data-v="no">Decline</button><button type="button" data-v="yes">Accept</button></div>';
    b.addEventListener("click",function(e){var v=e.target.getAttribute&&e.target.getAttribute("data-v");if(!v)return;set(v);b.remove();v==="yes"?load():clear()});
    document.body.appendChild(b);
  }
  var v=get();
  if(v==="yes") load(); else if(v!=="no") ask();
  document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-cookie-choice]")){ask()}});
})();
