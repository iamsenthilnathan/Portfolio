// Senthil Nathan · Tamil Hero Click-to-Who & Lime Hover Over Blue Hero
(function () {
  var hero = document.getElementById("ab-tamil-hero");
  var who = document.getElementById("who");
  if (hero && who) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const letters = hero.querySelectorAll('.ab-tamil-hero__svg [fill="#bdff00"]');
      letters.forEach((letter, i) => {
        letter.setAttribute("pathLength", "1");
        letter.animate([
          { stroke: "#bdff00", strokeDasharray: "1", strokeDashoffset: "1", fillOpacity: 0 },
          { stroke: "#bdff00", strokeDasharray: "1", strokeDashoffset: "0", fillOpacity: 0, offset: .48 },
          { stroke: "transparent", strokeDasharray: "1", strokeDashoffset: "0", fillOpacity: 1 }
        ], { duration: 1230, delay: 40 * i, fill: "backwards", easing: "ease-in-out" });
      });
    }
    hero.addEventListener("click", function () {
      who.scrollIntoView({ behavior: "smooth" });
    });

    function syncHeroNavHover() {
      var rect = hero.getBoundingClientRect();
      document.body.classList.toggle("is-about-hero-top", rect.bottom > 80);
    }
    syncHeroNavHover();
    window.addEventListener("scroll", function () { requestAnimationFrame(syncHeroNavHover); }, { passive: true });
  }
})();

// The four keepsakes work independently, including with Enter and Space.
document.querySelectorAll('.bio-item[aria-pressed]').forEach(item => {
  item.addEventListener('click', () => {
    item.setAttribute('aria-pressed', String(item.getAttribute('aria-pressed') !== 'true'));
  });
});

(() => {
  const w=document.querySelector('.warranty')
  if (!w) return
  const clause=w.querySelector('.clause')
  const action=w.querySelector('em')
  let clock=action.querySelector('span')
  let deadline, attempts=0, timer
  function update(){
    const left=Math.max(0,Math.ceil((deadline-performance.now())/1000))
    clock.textContent='00:'+String(left).padStart(2,'0')
    if(!left){
      clearInterval(timer)
      w.classList.add('expired')
      clause.textContent=attempts ? 'Your claim spent 30 seconds in review. I was the reviewer.' : 'You spent the entire return window reading my About page. I’m putting that on my résumé.'
      action.textContent='Appeal the decision ↗'
    }
  }
  function startClock(){
    if(deadline) return
    deadline=performance.now()+30000
    timer=setInterval(update,250)
    update()
  }
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.intersectionRatio>=.5)){
      startClock()
      observer.disconnect()
    }
  },{threshold:.5})
  observer.observe(w)
  const original=clause.textContent
  function claim(){
    startClock()
    if(w.classList.contains('expired')){
      clause.textContent='Appeal received. I’ve escalated it to my supervisor. Mum says no.'
      action.textContent='Reopen case ↻'
      w.onclick=()=>{
        w.classList.remove('expired')
        attempts=0
        deadline=0
        clause.textContent=original
        action.innerHTML='Return Senthil <span>00:30</span>'
        clock=action.querySelector('span')
        w.onclick=claim
        startClock()
      }
      return
    }
    const lines=[
      'You’re returning me? We haven’t even had the awkward salary conversation.',
      'Reason for return: “Overthinks.” You’ve now clicked a fictional warranty twice.',
      'Three clicks. I’m starting to think this is a usability test. How am I doing?',
      'You can stop clicking. I’m contractually obliged to run out the clock.'
    ]
    clause.textContent=lines[Math.min(attempts++,lines.length-1)]
    action.firstChild.textContent=attempts===1?'Confirm return ':'Chase support '
  }
  w.onclick=claim
})()
