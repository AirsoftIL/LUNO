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
  const photo = document.querySelector('#photo');
  if (!photo) return;
  const img = document.querySelector('#current');
  const open = document.querySelector('.zoom');
  open.addEventListener('click', () => {
    photo.querySelector('img').src = img.src;
    photo.showModal();
  });
  photo.querySelector('button').addEventListener('click', () => photo.close());
  photo.addEventListener('click', e => { if(e.target === photo) photo.close(); });
})();
