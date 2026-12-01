(function(){
  var el = document.getElementById('portraitWipe');
  if(!el) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var target = 0, cur = 0, raf = null, played = false, hintDone = false;

  function set(v){ el.style.setProperty('--p', v.toFixed(4)); }
  function tick(){
    cur += (target - cur) * 0.16;
    if (Math.abs(target - cur) < 0.0015) { cur = target; set(cur); raf = null; return; }
    set(cur); raf = requestAnimationFrame(tick);
  }
  function go(t){
    target = Math.max(0, Math.min(1, t));
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function hideHint(){
    if (hintDone) return;
    hintDone = true;
    var hint = document.querySelector('.pw-hint');
    if (hint) hint.classList.add('is-hidden');
  }
  function fromPointer(e){
    var r = el.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width;
    var y = (e.clientY - r.top) / r.height;
    go(x * 0.72 + y * 0.28);
  }

  el.addEventListener('pointermove', function(e){
    if (e.pointerType === 'touch') return;
    hideHint(); fromPointer(e);
  });
  el.addEventListener('pointerleave', function(){ go(0); });
  el.addEventListener('pointerdown', function(e){
    if (e.pointerType !== 'touch') return;
    hideHint(); go(target > 0.5 ? 0 : 1);
  });

  if (!reduced) {
    setTimeout(function(){
      if (played || cur > 0.02) return;
      played = true;
      go(1);
      setTimeout(function(){ if (target === 1) go(0); }, 1000);
    }, 1100);
  }
})();
