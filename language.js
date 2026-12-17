(() => {
  const translations = {
    ru: {
      subtitle: 'графический дизайнер в москве',
      telegram: 'телеграм:',
      mail: 'почта:',
      bio: `уже несколько лет изучаю графический дизайн. сейчас мне интересны книжный дизайн, вёрстка и печать. я всегда открыта предложениям о работе в некоммерческих творческих проектах.<br><br>в свободное время изучаю керамику, музыку и рисунок. ещё я много путешествую`,
      project: {
        'someone baked this': '<strong>someone baked this</strong> — бренд, посвящённый ручной работе, вниманию к деталям и воплощению личных историй через сладости.',
        mindplug: '<a href="https://caesarusss.github.io/poster_code/">ссылка на сайт</a><br><br>mindplug — радиоплатформа с разными типами звуков. она помогает людям справляться со страхом тишины и бессонницей. сайт раскрывает визуальную айдентику продукта.',
        'korean calendar': 'специальный календарь для корейских работников, которым нужно отмечать выходные и государственные праздники, а также вручную отмечать важные события.',
        'abc zine': 'abc zine — визуальный эксперимент с типографикой, буквами и графической выразительностью.',
        plantae: 'айдентика для чайной и культурного сообщества. работа в процессе.',
        'card game': 'card game — карточная игра с авторской графикой.',
        'art lebedev studio': '<a href="https://www.artlebedev.ru/" target="_blank" rel="noopener noreferrer">ссылка на сайт</a><br><br>разрабатывала шаблоны и лейауты для «фокуса», улучшала ux, тестировала продукт и документировала баги; также создавала контент и рассылки для продуктов студии.',
        'pho bo': 'создавала визуальные материалы для соцсетей и рекламы, готовила печатные макеты и презентации, занималась ретушью и 3d-графикой, проводила дизайн- и smm-ревью.',
        'silwer sword fest': '<a href="http://sword.gitis.net/" target="_blank" rel="noopener noreferrer">ссылка на сайт</a><br><br>айдентика для фестиваля фехтования от учебного заведения гитис.',
        eventforme: '<a href="https://eventforme.ru/" target="_blank" rel="noopener noreferrer">ссылка на сайт</a><br><br>айдентика и разработка веб-платформы для планирования свадьбы и других мероприятий.',
        'event posters': 'серия постеров для музыкального сообщества.',
        'bookbinding zine': 'зин-инструкция по сшиванию книг японским переплётом.',
        'bookbinding design': 'зин-инструкция по сшиванию книг японским переплётом.',
        'music zine': 'зин о моих музыкальных открытиях 2025 года.',
        'berlin zine': 'зин, основанный на песне heroes дэвида боуи.<br>берлин, память, одиночество, идентичность.'
      }
    },
    en: {
      subtitle: 'graphic designer in moscow',
      telegram: 'telegram:',
      mail: 'mail:',
      bio: `been studying graphic design for several years now. currently i’m interested in book design, layout and printing. i’m always open to job offers in non-profit creative projects.<br><br>in my free time, i’m learning ceramics, music, and drawing. i also travel a lot`,
      project: {
        'art lebedev studio': '<a href="https://www.artlebedev.ru/" target="_blank" rel="noopener noreferrer">website link</a><br><br>designed templates and layouts for fokus, improved ux, tested the product and documented bugs; also created social media content and email campaigns.',
        'pho bo': 'created social and advertising visuals, print layouts and presentations; retouched images, worked with 3d graphics, and conducted design and smm reviews.',
        'silwer sword fest': '<a href="http://sword.gitis.net/" target="_blank" rel="noopener noreferrer">website link</a><br><br>visual identity for a fencing festival organized by GITIS, a performing arts educational institution.',
        eventforme: '<a href="https://eventforme.ru/" target="_blank" rel="noopener noreferrer">website link</a><br><br>visual identity and web platform development for planning weddings and other events.',
        'event posters': 'a poster series for a music community.',
        'bookbinding zine': 'an instructional zine on japanese bookbinding.',
        'bookbinding design': 'an instructional zine on japanese bookbinding.',
        'korean calendar': 'a calendar for korean workers to mark weekends, national holidays, and personal events by hand.',
        'abc zine': 'abc zine — a visual experiment with typography, letters, and graphic expression.',
        'card game': 'a card game featuring original graphics.',
        plantae: 'visual identity for a tea house and cultural community. work in progress.',
        'music zine': 'a zine about my musical discoveries in 2025.',
        'berlin zine': 'a zine based on david bowie’s song heroes.<br>berlin, memory, loneliness, identity.',
        mindplug: '<a href="https://caesarusss.github.io/poster_code/">website link</a><br><br>mindplug is a radio platform featuring different types of sound. it helps people cope with silence anxiety and sleeplessness. the website presents the product’s visual identity.'
      }
    }
  };

  let currentLanguage = 'en';

  function updateProjectDescription() {
    const paragraph = document.querySelector('.project-content .project-text-block p');
    const selectedName = document.querySelector('.card.selected .text')?.textContent.trim().toLowerCase();
    const description = selectedName && translations[currentLanguage].project[selectedName];

    if (paragraph && description && paragraph.innerHTML !== description) {
      paragraph.innerHTML = description;
    }
  }

  function applyLanguage(language) {
    if (!translations[language]) return;
    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const value = translations[language][element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });

    document.querySelectorAll('.language-button').forEach(button => {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    updateProjectDescription();
  }

  document.addEventListener('click', event => {
    const languageButton = event.target.closest('.language-button');
    if (languageButton) applyLanguage(languageButton.dataset.lang);

    const card = event.target.closest('.card:not(.empty-card)');
    if (card) {
      document.querySelectorAll('.card.selected').forEach(item => item.classList.remove('selected'));
      card.classList.add('selected');
      updateProjectDescription();
    }
  });

  document.addEventListener('project:opened', updateProjectDescription);
  window.applyPortfolioLanguage = () => applyLanguage(currentLanguage);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyLanguage('en'));
  } else {
    applyLanguage('en');
  }
})();
