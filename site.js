(() => {
  const gate = document.querySelector('#age');
  const shop = document.querySelector('#shop');
  const form = gate.querySelector('form');
  const box = form.querySelector('input');
  const enter = form.querySelector('[type=submit]');
  const key = 'luno-air-age-18-v1';
  function unlock() {
    gate.close();
    shop.inert = false;
    document.documentElement.classList.remove('locked');
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
  let accepted = false;
  try { accepted = sessionStorage.getItem(key) === 'yes'; } catch {}
  gate.addEventListener('cancel', e => e.preventDefault());
  if (accepted) unlock();
  else {
    gate.showModal();
    box.checked = false;
    box.addEventListener('change', () => {enter.disabled = !box.checked;});
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!box.checked) return;
      try { sessionStorage.setItem(key,'yes'); } catch {}
      unlock();
      document.querySelector('header a').focus({preventScroll:true});
    });
    document.querySelector('#minor').onclick = () => {
      form.hidden = true;
      gate.querySelector('#ageTitle').textContent = 'הכניסה מוגבלת';
      gate.querySelector('#ageNote').hidden = true;
      const denied = gate.querySelector('.denied');
      denied.hidden = false;
      denied.focus();
    };
  }
  const view = document.querySelector('#view');
  const start = view.dataset.start;
  const views = new Map([[start,view.cloneNode(true)]]);
  document.querySelectorAll('template[id^="view-"]').forEach(t=>views.set(t.id.slice(5),t.content));
  let active = start;
  let lastCard = null;
  function show(id, section) {
    if (!views.has(id)) return;
    if (active !== id) {
      const source = views.get(id);
      view.replaceChildren(...Array.from(source.childNodes,n=>n.cloneNode(true)));
      document.querySelector('header .floating-contact').replaceWith(
        document.getElementById('contact-'+id).content.cloneNode(true));
      active = id;
      const name = view.querySelector('h1').textContent.trim();
      document.title = id==='home'?'LunoAirsoft | אקדחי איירסופט':name+' | LunoAirsoft';
    }
    let focus = view.querySelector('h1');
    const restore = id==='home' && section==='return' && lastCard;
    if (restore) focus = view.querySelector('[data-model="'+lastCard+'"]') || focus;
    if (section==='collection' || section==='service') focus = view.querySelector('#'+section);
    if (!focus.matches('button')) focus.tabIndex=-1;
    focus.focus({preventScroll:true});
    if (restore || section==='collection' || section==='service') {
      focus.scrollIntoView({behavior:'instant',block:restore?'center':'start'});
    } else window.scrollTo({top:0,behavior:'instant'});
  }
  shop.addEventListener('click',e=>{
    const control=e.target.closest('[data-model],[data-home],.zoom,#photo button,#photo');
    if (!control || shop.inert) return;
    if (control.dataset.model) {
      if (active==='home') lastCard=control.dataset.model;
      show(control.dataset.model);
    } else if (control.dataset.home) {
      e.preventDefault();
      show('home',control.matches('.back') && lastCard?'return':control.dataset.home);
    } else {
      const photo=view.querySelector('#photo');
      if (control.matches('.zoom')) photo.showModal();
      else if (e.target===photo || control.matches('button')) photo.close();
    }
  });
})();

