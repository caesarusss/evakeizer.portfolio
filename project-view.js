(() => {
  const A = 'assets/images/';
  const projects = {
    'mindplug': {type:'video', video:'mindplug.mp4', className:'mindplug-project', gallery:[]},
    'korean calendar': {type:'video', video:'calendar.mp4', className:'calendar-project', small:['calendar_small_1.jpg','calendar_small_2.jpg'], gallery:['calendar_small_3.jpg','calendar_small_4.jpg','calendar_small_5.jpg','calendar_small_6.jpg','calendar_small_7.jpg'], button:'5 more photos'},
    'music zine': {type:'image', large:'zine_1.jpg', small:['zine_2.jpg','zine_3.jpg'], gallery:['zine_4.jpg','zine_5.jpg','zine_6.jpg','zine_7.jpg','zine_8.jpg','zine_9.jpg'], button:'6 more photos', className:'music-zine-project'},
    'event posters': {type:'image', large:'eposters_1.jpg', small:['eposters_2.jpg','eposters_3.jpg'], gallery:['eposters_2.jpg','eposters_3.jpg','eposters_4.jpg','eposters_5.jpg'], button:'4 more photos', className:'event-posters-project'},
    'berlin zine': {type:'video', video:'berlin_mp4.mp4', className:'berlin-zine-project'},
    'bookbinding zine': {type:'image', large:'bbzine_1.jpg', small:['bbzine_2.jpg','bbzine_3.jpg'], gallery:['bbzine_4.jpg','bbzine_5.jpg','bbzine_6.jpg','bbzine_7.jpg'], button:'4 more photos', className:'bookbinding-zine-project'},
    'abc zine': {type:'image', large:'abc_1.jpg', small:['abc_2.jpg','abc_3.jpg'], gallery:['abc_4.jpg','abc_5.jpg'], button:'2 more photos'},
    'plantae': {type:'image', large:'plantae_1.jpg', small:['plantae_2.jpg','plantae_3.jpg'], gallery:['plantae_4.jpg','plantae_5.jpg','plantae_6.jpg'], button:'3 more photos'},
    'card game': {type:'image', large:'game.png', small:['game_1.jpg','game_2.jpg'], gallery:['game_3.jpg','game_4.jpg','game_5.jpg','game_6.jpg','game_7.jpg','game_8.jpg'], button:'6 more photos'}
  };
  const panel = document.querySelector('.project-content');
  const gallery = document.querySelector('.gallery-overlay');
  const galleryContent = gallery?.querySelector('.gallery-content');
  const counter = gallery?.querySelector('.gallery-counter');
  let galleryItems = [], galleryIndex = 0;

  function img(file, alt, cls='') {
    return `<img class="${cls}" src="${A}${file}" alt="${alt}">`;
  }
  function openGallery(items, start=0) {
    if (!items.length || !gallery) return;
    galleryItems = items; galleryIndex = start;
    renderGallery();
    gallery.classList.add('active');
  }
  function renderGallery() {
    const file = galleryItems[galleryIndex];
    galleryContent.innerHTML = img(file, 'project photo');
    if (counter) counter.textContent = `${galleryIndex + 1}/${galleryItems.length}`;
  }
  function showProject(name) {
    const data = projects[name];
    if (!data || !panel) return;
    panel.className = `project-content active ${data.className || ''}`;
    const leftMedia = data.type === 'video'
      ? (data.small || []).map((f,i)=>`<div class="project-small-img">${img(f, `${name} detail ${i+1}`)}</div>`).join('')
      : (data.small || []).map((f,i)=>`<div class="project-small-img">${img(f, `${name} detail ${i+1}`)}</div>`).join('');
    const large = data.type === 'video'
      ? `<video autoplay muted loop playsinline><source src="${A}${data.video}" type="video/mp4"></video>`
      : img(data.large, `${name} main image`);
    const isWideVideo = ['mindplug','berlin zine'].includes(name);
    panel.innerHTML = `<div class="project-wrapper">
      <div class="project-left-column ${isWideVideo ? 'wide-media' : ''}">
        ${isWideVideo ? large : leftMedia}
        ${data.button ? `<a href="#" class="more-photos"><span>${data.button}</span></a>` : ''}
      </div>
      ${isWideVideo ? '' : `<div class="project-large-img">${large}</div>`}
      <div class="project-bottom-container">
        <div class="project-text-block"><p></p></div>
        <div class="project-go-back"><span class="back-dot"></span><span class="back-text">go back</span></div>
      </div>
    </div>`;
    document.body.classList.add('project-open');
    const btn = panel.querySelector('.more-photos');
    if (btn) btn.addEventListener('click', e => {
      e.preventDefault();
      openGallery(data.gallery || []);
    });
    panel.querySelector('.project-go-back').addEventListener('click', closeProject);
    // Let the language module fill the project description from the selected card.
    document.querySelectorAll('.card.selected').forEach(c => c.classList.remove('selected'));
    const card = [...document.querySelectorAll('.card')].find(c => c.querySelector('.text')?.textContent.trim().toLowerCase() === name);
    if (card) card.classList.add('selected');
    document.dispatchEvent(new Event('project:opened'));
    if (window.applyPortfolioLanguage) window.applyPortfolioLanguage();
  }
  function closeProject() {
    if (!panel) return;
    panel.classList.remove('active');
    document.body.classList.remove('project-open');
    const cardsPanel = document.querySelector('.content');
    if (cardsPanel) {
      cardsPanel.style.opacity = '';
      cardsPanel.style.visibility = '';
      cardsPanel.style.pointerEvents = '';
    }
    document.querySelectorAll('.card.selected').forEach(c => c.classList.remove('selected'));
    document.dispatchEvent(new Event('project:closed'));
  }
  document.addEventListener('click', e => {
    const card = e.target.closest('.card:not(.empty-card)');
    if (card) {
      const name = card.querySelector('.text')?.textContent.trim().toLowerCase();
      if (name) showProject(name);
    }
    if (e.target === gallery) gallery.classList.remove('active');
  });
  gallery?.querySelector('.prev')?.addEventListener('click', e => {
    e.stopPropagation(); galleryIndex = (galleryIndex - 1 + galleryItems.length) % galleryItems.length; renderGallery();
  });
  gallery?.querySelector('.next')?.addEventListener('click', e => {
    e.stopPropagation(); galleryIndex = (galleryIndex + 1) % galleryItems.length; renderGallery();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { gallery?.classList.remove('active'); closeProject(); }
    if (gallery?.classList.contains('active') && e.key === 'ArrowRight') { galleryIndex=(galleryIndex+1)%galleryItems.length; renderGallery(); }
    if (gallery?.classList.contains('active') && e.key === 'ArrowLeft') { galleryIndex=(galleryIndex-1+galleryItems.length)%galleryItems.length; renderGallery(); }
  });
})();
