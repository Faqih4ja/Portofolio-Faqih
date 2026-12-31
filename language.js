(() => {
  const one = selector => document.querySelector(selector);
  const buttons = document.querySelectorAll('.languages button');
  const key = 'faqih.portfolio.language';
  const translations = [];
  function bind(node, id, en, attr) {
    const original = attr ? node.getAttribute(attr) : node.textContent;
    translations.push(lang => {
      const value = lang === 'id' ? (id ?? original) : en;
      if (attr) node.setAttribute(attr, value);
      else node.textContent = value;
    });
  }
  bind(one('title'), 'Portofolio', 'Portfolio');
  bind(one('.navbar-brand'), 'Siapa saya?', 'Who am I?');
  bind(one('.languages'), 'Bahasa', 'Language', 'aria-label');
  bind(one('.navbar-toggler'), 'Buka atau tutup menu', 'Toggle navigation', 'aria-label');
  bind(one('[href="#Home"]'), 'Beranda', 'Home');
  bind(one('[href="#About"]'), 'Tentang', 'About');
  bind(one('[href="#Skills"]'), 'Keahlian', 'Skills');
  bind(one('[href="#Project"]'), 'Portofolio', 'Portfolio');
  bind(one('#Home .lead'), 'Pelajar | Calon Pengembang | Kreator Konten', 'Student | Aspiring Developer | Content Creator');
  bind(one('#Home img'), 'Foto Faqih Ibrahim', 'Photo of Faqih Ibrahim', 'alt');
  bind(one('#About h1'), 'Tentang Saya', 'About Me');
  bind(one('#About .text-left'), null, 'Faqih Ibrahim studies at SMK Informatika Fithrah Insani Bandung. His interest in games led him to study Software and Game Development. He was born in Bekasi on December 29, 2007.');
  bind(one('#About h5.text-start'), null, 'Faqih also creates gaming content. He records and edits his own videos and designs the thumbnails. In his spare time, he enjoys graphic design and drawing.');
  bind(one('#Skills h2'), 'Keahlian Saya', 'My Skills');
  const skills = document.querySelectorAll('#Skills h3');
  bind(skills[2], 'Desain Grafis', 'Graphic Design');
  bind(skills[3], 'Penyuntingan Video', 'Video Editing');
  bind(one('#Project h2'), 'Portofolio', 'Portfolio');
  document.querySelectorAll('.game-project a').forEach(game => {
    const gameURL = new URL(game.href);
    translations.push(lang => {
      gameURL.searchParams.set('lang', lang);
      game.href = gameURL.href;
    });
  });
  if (one('.coin-project')) {
    bind(one('.coin-project p'), null, 'Flip a virtual coin and see how many times the same side lands face up in a row.');
    bind(one('.coin-project a span'), null, 'Try it now');
  }
  if (one('.astronaut-project')) {
    bind(one('.astronaut-project p'), null, 'Dodge meteors and beat your high score in this 2D game I built with Unity.');
    bind(one('.astronaut-project a span'), null, 'Play now');
  }
  const projects = [
    ['Menggambar', 'Drawing', 'Drawing helps me develop the creativity I use in my tech projects. Here is one of my drawings.'],
    ['Kode Portofolio', 'Portfolio Code', 'This screenshot shows the code behind my portfolio. I built it with Bootstrap 5, help from AI, and a lot of hard work.', 'This is the code behind my portfolio. I built it with Bootstrap 5 and help from AI, guided by my faith and a desire to learn.'],
    ['Penyuntingan Video', 'Video Editing', 'I know the basics of video editing and usually share my edits on TikTok or YouTube.'],
    ['Konten TikTok', 'TikTok Content', 'I create content for TikTok, mostly short video clips.'],
    ['Konten YouTube', 'YouTube Content', 'I make gameplay videos and Shorts for my YouTube channel.'],
    ['Desain Grafis', 'Graphic Design', 'I made this design in Canva. I’m still learning, and I enjoy creating eye-catching designs.']
  ];
  document.querySelectorAll('.card-project').forEach((card, i) => {
    const [id, en, caption, detail] = projects[i];
    bind(card, id, en, 'data-title');
    bind(card, null, detail ?? caption, 'data-desc');
    bind(card.querySelector('img'), id, en, 'alt');
    bind(card.querySelector('.card-text'), null, caption);
  });
  bind(one('#projectModalLabel'), 'Detail Proyek', 'Project Details');
  bind(one('#modalImage'), 'Gambar proyek', 'Project image', 'alt');
  bind(one('.btn-close'), 'Tutup', 'Close', 'aria-label');
  bind(one('.zoom-hint').lastChild, ' Klik gambar untuk layar penuh', ' Click the image to view it full screen');
  bind(one('[data-z="in"]'), 'Perbesar', 'Zoom in', 'title');
  bind(one('[data-z="out"]'), 'Perkecil', 'Zoom out', 'title');
  bind(one('[data-z="reset"]'), 'Ukuran awal', 'Reset zoom', 'title');
  bind(one('[data-z="close"]'), 'Tutup', 'Close', 'title');
  bind(one('footer h2'), 'Hubungi Saya', 'Contact Me');
  bind(one('footer p.text-white-50'), null, 'Feel free to reach out if you have a question, want to collaborate, or just want to chat!');
  bind(one('footer h5'), 'Kontak dan Media Sosial', 'Contact and Social Media');
  bind(one('footer .small'), '© 2024 Faqih. Hak cipta dilindungi.', '© 2024 Faqih. All rights reserved.');
  bind(one('.c-mail'), null, one('.c-mail').href.split('?')[0] + '?subject=Hello&body=Hi%20Faqih', 'href');
  bind(one('.c-wa'), null, one('.c-wa').href.split('?')[0] + '?text=' + encodeURIComponent('Hi Faqih, I found your portfolio and have a question.'), 'href');
  bind(one('.loader-msg span'), 'Sedang memuat...', 'Working on it...');

  function apply(lang) {
    document.documentElement.lang = lang;
    translations.forEach(update => update(lang));
    buttons.forEach(button => button.setAttribute('aria-pressed', button.lang === lang));
    window.ScrollTrigger?.refresh();
  }
  let initial = 'id';
  try { if (localStorage.getItem(key) === 'en') initial = 'en'; } catch {}
  const linkedLanguage = new URLSearchParams(location.search).get('lang');
  const hasLanguage = linkedLanguage === 'id' || linkedLanguage === 'en';
  apply(hasLanguage ? linkedLanguage : initial);
  buttons.forEach(button => button.addEventListener('click', () => {
    apply(button.lang);
    if (hasLanguage) {
      const url = new URL(location.href);
      url.searchParams.set('lang', button.lang);
      history.replaceState(history.state, '', url);
    }
    try { localStorage.setItem(key, button.lang); } catch {}
  }));
})();
