(function(){
  function fix(img){var s=img.getAttribute('src');if(s&&window.PIMG&&window.PIMG[s])img.src=window.PIMG[s];}
  function scan(root){if(root.querySelectorAll)Array.prototype.forEach.call(root.querySelectorAll('img'),fix);}
  new MutationObserver(function(muts){muts.forEach(function(m){
    Array.prototype.forEach.call(m.addedNodes,function(n){if(n.nodeType!==1)return;if(n.tagName==='IMG')fix(n);scan(n);});
    if(m.type==='attributes')fix(m.target);
  });}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
  document.addEventListener('DOMContentLoaded',function(){scan(document);});
})();
