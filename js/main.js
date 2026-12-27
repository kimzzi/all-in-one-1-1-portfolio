const siteHeader = document.querySelector('.site-header');
const siteBrand = document.querySelector('.site-brand');
const themeToggle = document.querySelector('#theme-toggle');
const menuToggle = document.querySelector('#menu-toggle');
const siteMenu = document.querySelector('#site-menu');
const scrollTopButton = document.querySelector('#scroll-top');
const desktopWidth = window.matchMedia('(min-width: 768px)');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeStorageKey = 'yunseul-theme';
const pageParams = new URLSearchParams(window.location.search);
const translate = typeof siteLocale === 'undefined'
  ? (text, fields = {}) => text.replace(/\{(\w+)\}/g, (token, name) => fields[name] ?? token)
  : siteLocale.translate;
const localizedPage = typeof siteLocale === 'undefined' ? (path) => path : siteLocale.pagePath;

const readTheme = () => {
  try {
    const storedTheme = localStorage.getItem(themeStorageKey);
    return storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : null;
  } catch (error) {
    console.warn('화면 모드 설정을 읽을 수 없습니다.', error);
    return null;
  }
};

const savedTheme = readTheme();
const STATE = {
  theme: savedTheme ?? (systemTheme.matches ? 'dark' : 'light'),
  followsSystemTheme: savedTheme === null,
  menuOpen: false,
  projects: {
    status: 'idle',
    repositories: [],
    query: '',
    language: ''
  }
};

const renderTheme = () => {
  document.documentElement.dataset.theme = STATE.theme;
  themeToggle.setAttribute('aria-pressed', String(STATE.theme === 'dark'));
};
renderTheme();

themeToggle.addEventListener('click', () => {
  STATE.followsSystemTheme = false;
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  renderTheme();
  try {
    localStorage.setItem(themeStorageKey, STATE.theme);
  } catch (error) {
    console.warn('화면 모드 설정을 저장할 수 없습니다.', error);
  }
});

systemTheme.addEventListener('change', (event) => {
  if (!STATE.followsSystemTheme) return;
  STATE.theme = event.matches ? 'dark' : 'light';
  renderTheme();
});

const heroHeadline = document.querySelector('#hero-title');
const heroHeadlineText = heroHeadline?.querySelector('.hero-title-text');
const heroTypedText = heroHeadline?.querySelector('.hero-title-typed');
if (heroHeadlineText && heroTypedText) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reducedMotion.matches) {
    const characters = Array.from(heroHeadlineText.textContent.trim());
    let position = 0;
    heroHeadline.classList.add('is-typing');
    const stopTyping = () => {
      window.clearInterval(timer);
      heroHeadline.classList.remove('is-typing');
      heroTypedText.textContent = '';
      reducedMotion.removeEventListener('change', onMotionChange);
      document.removeEventListener('yunseul-language-change', stopTyping);
    };
    const onMotionChange = (event) => {
      if (event.matches) stopTyping();
    };
    const timer = window.setInterval(() => {
      heroTypedText.textContent += characters[position];
      position += 1;
      if (position >= characters.length) stopTyping();
    }, 45);
    reducedMotion.addEventListener('change', onMotionChange);
    document.addEventListener('yunseul-language-change', stopTyping);
  }
}

const setMenuOpen = (open) => {
  STATE.menuOpen = open;
  siteMenu.classList.toggle('active', STATE.menuOpen);
  menuToggle.setAttribute('aria-expanded', String(STATE.menuOpen));
};

menuToggle.addEventListener('click', () => {
  setMenuOpen(!STATE.menuOpen);
});

siteMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});
desktopWidth.addEventListener('change', () => {
  setMenuOpen(false);
});

const updateScrollControls = () => {
  siteHeader.classList.toggle('is-scrolled', window.scrollY >= 60);
  scrollTopButton.hidden = window.scrollY < 300;
};

window.addEventListener('scroll', updateScrollControls, { passive: true });
updateScrollControls();

scrollTopButton.addEventListener('click', () => {
  siteBrand.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});

const photoPath = (file) => './images/' + file.split('/').map(encodeURIComponent).join('/');
const programPath = (id) => localizedPage('./program.html?course=' + encodeURIComponent(id));
const findProgram = (id) => programs.find((program) => program.id === id);

const makePhoto = (photo) => {
  const image = document.createElement('img');
  image.className = 'program-photo';
  image.src = photoPath(photo.file);
  image.alt = translate(photo.alt);
  image.loading = 'lazy';
  return image;
};

const makeProgramCard = (program) => {
  const card = document.createElement('article');
  card.className = 'program-card';
  card.innerHTML = `
    <a class="program-photo-link"></a>
    <div class="program-copy">
      <h3></h3>
      <p></p>
      <a class="program-detail-link">수업 소개와 사진 보기 →</a>
    </div>
  `;

  const photoLink = card.querySelector('.program-photo-link');
  const name = translate(program.title);
  photoLink.href = programPath(program.id);
  photoLink.setAttribute('aria-label', translate('{name} 상세 보기', { name }));
  photoLink.append(makePhoto(program.photos[0]));
  card.querySelector('h3').textContent = name;
  card.querySelector('p').textContent = translate(program.summary);

  const detailLink = card.querySelector('.program-detail-link');
  detailLink.href = programPath(program.id);
  detailLink.textContent = translate('수업 소개와 사진 보기 →');
  detailLink.setAttribute('aria-label', translate('{name} 수업 소개와 사진 보기', { name }));
  return card;
};

const programGrid = document.querySelector('#program-grid');
let programObserver;
if (programGrid) {
  const renderPrograms = () => {
    programObserver?.disconnect();
    programGrid.replaceChildren(...programs.map(makeProgramCard));
    if (!('IntersectionObserver' in window)) return;
    const threshold = 0.2;
    programObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= threshold) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold });

    programGrid.querySelectorAll('.program-card').forEach((card) => programObserver.observe(card));
  };
  renderPrograms();
  document.addEventListener('yunseul-language-change', renderPrograms);
}

const makeGalleryItem = (photo) => {
  const figure = document.createElement('figure');
  figure.className = 'gallery-item';

  const link = document.createElement('a');
  link.href = photoPath(photo.file);
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', translate('{name} · 원본 사진 새 탭에서 보기', { name: translate(photo.alt) }));
  link.append(makePhoto(photo));
  figure.append(link);

  if (photo.caption) {
    const caption = document.createElement('figcaption');
    caption.textContent = translate(photo.caption);
    figure.append(caption);
  }

  return figure;
};

const courseTitle = document.querySelector('#course-title');
if (courseTitle) {
  const course = findProgram(pageParams.get('course'));
  const renderCourse = () => {
    if (!course) {
      courseTitle.textContent = translate('교육 프로그램');
      document.querySelector('#course-status').textContent =
        translate('프로그램을 찾을 수 없습니다. 교육 프로그램 전체 보기에서 과목을 선택해 주세요.');
      return;
    }
    const courseName = translate(course.title);
    document.title = courseName + ' | ' + translate('윤슬교육개발원');
    courseTitle.textContent = courseName;
    document.querySelector('#course-introduction').textContent = translate(course.introduction);
    document.querySelector('#course-activities').replaceChildren(...course.activities.map((activity) => {
      const item = document.createElement('li');
      item.textContent = translate(activity);
      return item;
    }));
    document.querySelector('#course-gallery').replaceChildren(...course.photos.map(makeGalleryItem));
    document.querySelector('#course-contact').href =
      localizedPage('./index.html?program=' + encodeURIComponent(course.id) + '#contact');
    document.querySelector('#course-content').hidden = false;
  };
  renderCourse();
  document.addEventListener('yunseul-language-change', renderCourse);
}

const setupContact = (form) => {
  const fields = Array.from(form.querySelectorAll('[name]'));
  const programSelect = document.querySelector('#preferred-program');
  const status = document.querySelector('#form-status');
  const submit = document.querySelector('#submit-contact');
  const copy = document.querySelector('#copy-contact');
  const copyFallback = document.querySelector('#copy-fallback');
  const copyText = document.querySelector('#copy-text');
  const endpoint = contactSettings.endpoint.trim();
  const direct = /^https:\/\/formspree\.io\/f\/[a-z0-9]+\/?$/i.test(endpoint);
  let statusMessage = '';
  const setStatus = (message) => {
    statusMessage = message;
    status.textContent = translate(message);
  };
  const renderSubmitLabel = () => {
    const label = direct
      ? submit.disabled ? '문의 접수 중…' : '문의 접수하기'
      : '문의 이메일 작성';
    submit.textContent = translate(label);
  };

  programs.forEach(({ id, title }) => {
    programSelect.add(new Option(translate(title), title, false, id === pageParams.get('program')));
  });

  const showFieldError = (field) => {
    const value = field.value.trim();
    let message = '';

    if (field.validity.badInput || field.validity.rangeUnderflow || field.validity.stepMismatch ||
        (field.id === 'participants' && value && !Number.isSafeInteger(Number(value)))) {
      message = '1명 이상의 인원을 숫자로 입력해 주세요.';
    } else if (field.required && !value) {
      message = field.tagName === 'SELECT' ? '항목을 선택해 주세요.' : '이 항목을 입력해 주세요.';
    } else if (field.id === 'phone' && value &&
        (!/^\+?[0-9 ()-]+$/.test(value) || value.replace(/\D/g, '').length < 8)) {
      message = '연락처를 확인해 주세요. 예: 042-000-0000';
    } else if (field.type === 'email' && field.validity.typeMismatch) {
      message = '이메일 형식을 확인해 주세요. 예: test@example.com';
    }

    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.querySelector('#' + field.id + '-error').textContent = translate(message);
    return Boolean(message);
  };

  const readInquiry = () => {
    const firstInvalid = fields.filter(showFieldError)[0];

    if (firstInvalid) {
      setStatus('입력칸 아래의 안내를 확인해 주세요.');
      firstInvalid.focus();
      return null;
    }

    const details = new FormData(form);
    const institution = details.get('기관명').trim().replace(/\s+/g, ' ');
    const subject = '[윤슬교육개발원] 기관 수업 문의 - ' + institution;
    const lines = fields.map((field) => field.name + ': ' + (field.value.trim() || '미정 또는 미입력'));

    return { subject, body: lines.join('\r\n'), details };
  };

  form.addEventListener('input', (event) => {
    if (!fields.includes(event.target)) return;

    setStatus('');
    copyFallback.hidden = true;
    showFieldError(event.target);
  });

  copy.addEventListener('click', async () => {
    const inquiry = readInquiry();
    if (!inquiry) return;

    const text = '받는 사람: ' + contactSettings.email + '\n제목: ' + inquiry.subject +
      '\n\n' + inquiry.body;
    try {
      await navigator.clipboard.writeText(text);
      copyFallback.hidden = true;
      setStatus('문의 내용을 복사했습니다. 사용하시는 메일에서 붙여넣어 보내세요.');
    } catch {
      copyText.value = text;
      copyFallback.hidden = false;
      copyText.focus();
      copyText.select();
      setStatus('아래에 선택된 내용을 복사해 사용하시는 메일에서 보내세요.');
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const inquiry = readInquiry();
    if (!inquiry) return;

    if (!direct) {
      setStatus('메일 작성 화면을 요청했습니다. 메일이 열리지 않으면 문의 내용 복사를 이용해 주세요.');
      window.location.href = 'mailto:' + contactSettings.email +
        '?subject=' + encodeURIComponent(inquiry.subject) + '&body=' + encodeURIComponent(inquiry.body);
      return;
    }

    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    renderSubmitLabel();
    setStatus('문의를 보내는 중입니다…');
    inquiry.details.set('subject', inquiry.subject);
    const replyEmail = document.querySelector('#email').value.trim();
    if (replyEmail) inquiry.details.set('email', replyEmail);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: inquiry.details
      });

      if (!response.ok) {
        setStatus('접수에 실패했습니다. 입력 내용을 복사해 이메일로 문의하실 수 있습니다.');
        return;
      }

      form.reset();
      copyFallback.hidden = true;
      setStatus('문의가 접수되었습니다. 남겨주신 연락처를 확인하고 안내드리겠습니다.');
    } catch {
      setStatus('접수 여부를 확인할 수 없습니다. 다시 보내기 전에 이메일로 접수 여부를 확인해 주세요.');
    } finally {
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
      renderSubmitLabel();
    }
  });

  submit.disabled = false;
  copy.disabled = false;
  const renderContactLanguage = () => {
    renderSubmitLabel();
    document.querySelector('#contact-mode').textContent = translate(direct
      ? '문의 접수하기를 누르면 작성한 내용이 윤슬교육개발원에 전달됩니다.'
      : '메일이 열리면 내용을 확인하고 메일 앱에서 보내기를 눌러 주세요.');
    Array.from(programSelect.options).slice(1).forEach((option) => {
      option.textContent = translate(option.value);
    });
    fields.filter((field) => field.getAttribute('aria-invalid') === 'true').forEach(showFieldError);
    setStatus(statusMessage);
  };
  renderContactLanguage();
  document.addEventListener('yunseul-language-change', renderContactLanguage);
};

const contactForm = document.querySelector('#contact-form');
if (contactForm) setupContact(contactForm);

const githubUsername = 'kimzzi';
const projectsStatus = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');
const retryProjects = document.querySelector('#retry-projects');
const projectFilter = document.querySelector('#project-filter');
const projectSearch = document.querySelector('#project-search');
const projectLanguageFilters = document.querySelector('#project-language-filters');
const unspecifiedLanguage = '언어 미지정';

const projectMessages = {
  idle: '',
  loading: 'GitHub 프로젝트를 불러오는 중입니다…',
  empty: '표시할 프로젝트가 없습니다.',
  error: '프로젝트를 불러올 수 없습니다.'
};

const createProjectCard = ({ name, description, language }) => {
  const card = document.createElement('article');
  card.className = 'program-card';
  card.innerHTML = '<div class="program-copy"><h3></h3><p class="project-language"></p><p></p><a>GitHub에서 보기</a></div>';

  card.querySelector('h3').textContent = name;
  card.querySelector('.project-language').textContent = translate(language || unspecifiedLanguage);
  card.querySelector('.project-language + p').textContent = description || translate('저장소 설명이 없습니다.');
  const link = card.querySelector('a');
  link.href = 'https://github.com/' + githubUsername + '/' + encodeURIComponent(name);
  link.textContent = translate('GitHub에서 보기');
  link.setAttribute('aria-label', translate('{name} 저장소를 GitHub에서 보기', { name }));
  return card;
};

const renderProjectLanguageOptions = () => {
  const languages = [...new Set(STATE.projects.repositories.map(({ language }) =>
    language || unspecifiedLanguage
  ))].sort((first, second) => first.localeCompare(second, 'ko'));
  if (STATE.projects.language && !languages.includes(STATE.projects.language)) {
    STATE.projects.language = '';
  }
  const buttons = ['', ...languages].map((language) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button-outline';
    button.dataset.language = language;
    button.setAttribute('aria-controls', 'projects-grid');
    button.textContent = translate(language || '전체 언어');
    return button;
  });
  projectLanguageFilters.replaceChildren(...buttons);
};

const renderProjects = () => {
  const { status, repositories, query, language } = STATE.projects;
  const searchTerm = query.trim().toLowerCase();
  const visibleRepositories = repositories.filter((repository) =>
    (!language || (repository.language || unspecifiedLanguage) === language) &&
    (repository.name.toLowerCase().includes(searchTerm) ||
      (repository.description ?? '').toLowerCase().includes(searchTerm))
  );

  projectLanguageFilters?.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  if (projectFilter) projectFilter.hidden = status !== 'success';
  retryProjects.hidden = status !== 'error';
  projectsGrid.setAttribute('aria-busy', String(status === 'loading'));
  if (status === 'success') {
    projectsStatus.textContent = visibleRepositories.length
      ? translate('프로젝트 {count}개', { count: visibleRepositories.length })
      : translate('검색 조건에 맞는 프로젝트가 없습니다.');
  } else {
    projectsStatus.textContent = translate(projectMessages[status]);
  }
  projectsGrid.replaceChildren(...visibleRepositories.map(createProjectCard));
};

const updateProjects = (changes) => {
  Object.assign(STATE.projects, changes);
  if (changes.status === 'success' && projectLanguageFilters) renderProjectLanguageOptions();
  renderProjects();
};

const loadProjects = async () => {
  if (STATE.projects.status === 'loading') return;
  updateProjects({ status: 'loading', repositories: [] });

  try {
    const response = await fetch('https://api.github.com/users/' + githubUsername + '/repos');
    if (!response.ok) throw new Error('GitHub API 응답: ' + response.status);
    const repositories = await response.json();
    if (!Array.isArray(repositories)) throw new Error('저장소 목록 형식이 올바르지 않습니다.');
    updateProjects({ status: repositories.length ? 'success' : 'empty', repositories });
  } catch (error) {
    console.warn('GitHub 프로젝트 조회에 실패했습니다.', error);
    updateProjects({ status: 'error', repositories: [] });
  }
};

if (projectsGrid) {
  projectSearch?.addEventListener('input', () => {
    updateProjects({ query: projectSearch.value });
  });
  projectLanguageFilters?.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-language]');
    if (button) updateProjects({ language: button.dataset.language });
  });
  retryProjects.addEventListener('click', loadProjects);
  document.addEventListener('yunseul-language-change', () => {
    if (STATE.projects.status === 'success' && projectLanguageFilters) renderProjectLanguageOptions();
    renderProjects();
  });
  loadProjects();
}
