/* BabuMastana — RDVV University MBA PYQ Archive */

(() => {
  'use strict';

  // =========================================================
  // RDVV MBA PAPER CATALOG (Years 2020–2026)
  // To attach a PDF, add year: 'papers/filename.pdf' inside makeYears({...})
  // e.g. papers: makeYears({ 2024: 'papers/MS-101-2024.pdf' })
  // =========================================================
  const YEARS = ['2026', '2025', '2024', '2023', '2022', '2021', '2020'];
  const makeYears = (links = {}) => YEARS.map((year) => ({ year, pdfUrl: links[year] || '' }));

  const RDVV_MBA_PAPERS = [
    // Semester 1
    { sem: '1', code: 'MS-101', name: 'Organizational Behavior', track: 'Core', papers: makeYears() },
    { sem: '1', code: 'MS-102', name: 'Principles & Practices of Management', track: 'Core', papers: makeYears() },
    { sem: '1', code: 'MS-103', name: 'Accounting for Managers', track: 'Core', papers: makeYears() },
    { sem: '1', code: 'MS-104', name: 'Managerial Economics', track: 'Core', papers: makeYears() },
    { sem: '1', code: 'MS-105', name: 'Computer Applications in Management', track: 'Core', papers: makeYears() },
    { sem: '1', code: 'MS-106', name: 'Quantitative Techniques for Managers', track: 'Core', papers: makeYears() },
    { sem: '1', code: 'MS-107', name: 'Legal Aspects of Business', track: 'Core', papers: makeYears() },
    { sem: '1', code: 'MS-108', name: 'Economic Environment of Business', track: 'Core', papers: makeYears() },

    // Semester 2
    { sem: '2', code: 'MS-201', name: 'Human Resource Management', track: 'Core', papers: makeYears() },
    { sem: '2', code: 'MS-202', name: 'Corporate Finance', track: 'Core', papers: makeYears() },
    { sem: '2', code: 'MS-203', name: 'Marketing Management', track: 'Core', papers: makeYears() },
    { sem: '2', code: 'MS-204', name: 'Production & Operations Management', track: 'Core', papers: makeYears() },
    { sem: '2', code: 'MS-205', name: 'Business Research Methodology', track: 'Core', papers: makeYears() },
    { sem: '2', code: 'MS-206', name: 'Managerial Communication', track: 'Core', papers: makeYears() },
    { sem: '2', code: 'MS-207', name: 'Management Science', track: 'Core', papers: makeYears() },
    { sem: '2', code: 'MS-208', name: 'Retail Management', track: 'Core', papers: makeYears() },

    // Semester 3
    { sem: '3', code: 'MS-301', name: 'Business Ethics & Corporate Governance', track: 'Core', papers: makeYears() },
    { sem: '3', code: 'MS-302', name: 'On-site Training Report & Viva-Voce (Guidelines)', track: 'Core', papers: makeYears() },
    { sem: '3', code: 'MS-3F1', name: 'Working Capital Management', track: 'Finance', papers: makeYears() },
    { sem: '3', code: 'MS-3F2', name: 'Tax Planning & Management', track: 'Finance', papers: makeYears() },
    { sem: '3', code: 'MS-3M1', name: 'Consumer Behavior', track: 'Marketing', papers: makeYears() },
    { sem: '3', code: 'MS-3M2', name: 'Advertising & Sales Promotion', track: 'Marketing', papers: makeYears() },
    { sem: '3', code: 'MS-3H1', name: 'Industrial Relations & Labor Laws', track: 'HR', papers: makeYears() },
    { sem: '3', code: 'MS-3I1', name: 'Database Management Systems', track: 'IT', papers: makeYears() },

    // Semester 4
    { sem: '4', code: 'MS-401', name: 'Strategic Management', track: 'Core', papers: makeYears() },
    { sem: '4', code: 'MS-403', name: 'Human Resource Development', track: 'HR', papers: makeYears() },
    { sem: '4', code: 'MS-404', name: 'Strategic Human Resource Management', track: 'HR', papers: makeYears() },
    { sem: '4', code: 'MS-405', name: 'Total Quality Management', track: 'HR', papers: makeYears() },
    { sem: '4', code: 'MS-406', name: 'Risk Management & Insurance', track: 'Finance', papers: makeYears() },
    { sem: '4', code: 'MS-407', name: 'Investment Analysis & Portfolio Management', track: 'Finance', papers: makeYears() },
    { sem: '4', code: 'MS-408', name: 'Project Management', track: 'Finance', papers: makeYears() },
    { sem: '4', code: 'MS-409', name: 'International Marketing', track: 'Marketing', papers: makeYears() },
    { sem: '4', code: 'MS-410', name: 'Rural & Industrial Marketing', track: 'Marketing', papers: makeYears() },
    { sem: '4', code: 'MS-411', name: 'Marketing of Services', track: 'Marketing', papers: makeYears() },
    { sem: '4', code: 'MS-412', name: 'System Analysis & Design', track: 'IT', papers: makeYears() },
    { sem: '4', code: 'MS-413', name: 'E-Business Technology & Management', track: 'IT', papers: makeYears() },
    { sem: '4', code: 'MS-414', name: 'Enterprise Resource Management', track: 'IT', papers: makeYears() },
  ];

  // =========================================================
  // RDVV MBA SEMESTER SYLLABUS (set `pdfUrl` to attach syllabus PDF)
  // =========================================================
  const RDVV_MBA_SYLLABUS = [
    {
      sem: '1',
      title: 'Semester 1 — Core Foundations',
      subtitle: 'Management principles, organizational behavior, economics, accounting & quantitative tools.',
      pdfUrl: '',
    },
    {
      sem: '2',
      title: 'Semester 2 — Functional Management',
      subtitle: 'HR, corporate finance, marketing, operations, research methodology & retail.',
      pdfUrl: '',
    },
    {
      sem: '3',
      title: 'Semester 3 — Ethics & Dual Specializations',
      subtitle: 'Compulsory ethics + internship viva, plus dual specialization electives (HR, Finance, Marketing, IT).',
      pdfUrl: '',
    },
    {
      sem: '4',
      title: 'Semester 4 — Strategy & Advanced Electives',
      subtitle: 'Strategic management, skill presentation evaluation, plus final specialization papers.',
      pdfUrl: 'papers/RDVV-MBA-Sem4-Syllabus.pdf',
    },
  ];

  // =========================================================
  // DOM & State
  // =========================================================
  const filterState = {
    view: 'papers', // 'papers' | 'syllabus'
    sem: 'all',
    year: 'all',
    track: 'all',
    query: '',
  };

  const heroSearchForm = document.getElementById('heroSearchForm');
  const heroSearchInput = document.getElementById('heroSearchInput');
  const pyqDrawer = document.getElementById('pyqDrawer');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerClose = document.getElementById('drawerClose');
  const drawerModeSwitch = document.getElementById('drawerModeSwitch');
  const drawerSearchInput = document.getElementById('drawerSearchInput');
  const paperFilterRow = document.getElementById('paperFilterRow');
  const semTabs = document.getElementById('semTabs');
  const yearFilter = document.getElementById('yearFilter');
  const specFilter = document.getElementById('specFilter');
  const paperList = document.getElementById('paperList');
  const paperCount = document.getElementById('paperCount');

  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalInfo = document.getElementById('modalInfo');
  const modalInfoList = document.getElementById('modalInfoList');
  const modalBrowseBtn = document.getElementById('modalBrowseBtn');
  const modalForm = document.getElementById('modalForm');
  const feedbackForm = document.getElementById('feedbackForm');
  const modalSuccess = document.getElementById('modalSuccess');
  const modalSuccessText = document.getElementById('modalSuccessText');
  const reqSemester = document.getElementById('reqSemester');
  const reqYear = document.getElementById('reqYear');
  const reqSubject = document.getElementById('reqSubject');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  }

  // =========================================================
  // Drawer Open / Close & Filtering
  // =========================================================
  function openDrawer(sem = 'all', view = 'papers') {
    filterState.sem = sem;
    filterState.view = view;
    syncDrawerUI();
    renderArchive();
    pyqDrawer.classList.add('is-open');
    pyqDrawer.setAttribute('aria-hidden', 'false');
    closeMobileMenu();
  }

  function closeDrawer() {
    pyqDrawer.classList.remove('is-open');
    pyqDrawer.setAttribute('aria-hidden', 'true');
  }

  function syncDrawerUI() {
    const isSyllabus = filterState.view === 'syllabus';
    drawerTitle.textContent = isSyllabus ? 'MBA Semester Syllabus' : 'Question Paper Archive';
    paperFilterRow.hidden = isSyllabus;

    drawerModeSwitch.querySelectorAll('.mode-tab').forEach((tab) => {
      const active = tab.dataset.view === filterState.view;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    semTabs.querySelectorAll('.tab-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.sem === filterState.sem);
    });
  }

  /** Build a combined View + 1-click Download pill group for a linked PDF. */
  function createPdfPillGroup(label, url, downloadFilename, downloadTitle) {
    const group = document.createElement('span');
    group.className = 'paper-pill-group';

    const viewLink = document.createElement('a');
    viewLink.className = 'year-btn';
    viewLink.href = url;
    viewLink.target = '_blank';
    viewLink.rel = 'noopener noreferrer';
    viewLink.textContent = `${label} ↗`;

    const dlLink = document.createElement('a');
    dlLink.className = 'year-dl-btn';
    dlLink.href = url;
    dlLink.setAttribute('download', downloadFilename);
    dlLink.title = downloadTitle;
    dlLink.textContent = '↓';

    group.append(viewLink, dlLink);
    return group;
  }

  function renderArchive() {
    if (filterState.view === 'syllabus') {
      renderSyllabus();
    } else {
      renderPapers();
    }
  }

  function renderSyllabus() {
    const q = filterState.query.trim().toLowerCase();

    const filtered = RDVV_MBA_SYLLABUS.filter((syl) => {
      if (filterState.sem !== 'all' && syl.sem !== filterState.sem) return false;
      if (!q) return true;
      const semSubjects = RDVV_MBA_PAPERS.filter((p) => p.sem === syl.sem);
      const haystack = `${syl.title} ${syl.subtitle} ${semSubjects.map((s) => `${s.code} ${s.name} ${s.track}`).join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });

    paperCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'semester' : 'semesters'}`;
    paperList.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = 'No matching syllabus semester found.<br />Try clearing the search or choosing All.';
      paperList.appendChild(empty);
      return;
    }

    filtered.forEach((syl) => {
      const card = document.createElement('article');
      card.className = 'syllabus-card';

      const header = document.createElement('div');
      header.className = 'syllabus-header';
      header.innerHTML = `
        <div>
          <span class="syllabus-sem-tag">Semester ${syl.sem}</span>
          <h3 class="subject-name">${syl.title}</h3>
          <p class="syllabus-subtitle">${syl.subtitle}</p>
        </div>
      `;

      const actions = document.createElement('div');
      actions.className = 'syllabus-actions';

      if (syl.pdfUrl) {
        actions.appendChild(
          createPdfPillGroup(
            `View Sem ${syl.sem} Syllabus`,
            syl.pdfUrl,
            `RDVV-MBA-Sem${syl.sem}-Syllabus.pdf`,
            `Download Sem ${syl.sem} Syllabus PDF`
          )
        );
      } else {
        const pdfBtn = document.createElement('button');
        pdfBtn.type = 'button';
        pdfBtn.className = 'year-btn';
        pdfBtn.textContent = `Submit Sem ${syl.sem} Syllabus PDF`;
        pdfBtn.addEventListener('click', () => {
          openSubmitModal({
            sem: `Semester ${syl.sem}`,
            year: '2025',
            subject: `Semester ${syl.sem} Official MBA Syllabus PDF`,
          });
          showToast(`Syllabus PDF not linked yet for Semester ${syl.sem}`);
        });
        actions.appendChild(pdfBtn);
      }

      const viewPapersBtn = document.createElement('button');
      viewPapersBtn.type = 'button';
      viewPapersBtn.className = 'year-btn is-ready';
      viewPapersBtn.textContent = `View Sem ${syl.sem} PYQs →`;
      viewPapersBtn.addEventListener('click', () => openDrawer(syl.sem, 'papers'));
      actions.appendChild(viewPapersBtn);

      card.append(header, actions);
      paperList.appendChild(card);
    });
  }

  function renderPapers() {
    const q = filterState.query.trim().toLowerCase();

    const filtered = RDVV_MBA_PAPERS.filter((item) => {
      if (filterState.sem !== 'all' && item.sem !== filterState.sem) return false;
      if (filterState.track !== 'all' && item.track !== filterState.track) return false;
      if (q) {
        const matchText = `${item.code} ${item.name} ${item.track} sem ${item.sem}`.toLowerCase();
        if (!matchText.includes(q)) return false;
      }

      const matchingPapers = item.papers.filter((p) => {
        if (filterState.year !== 'all' && p.year !== filterState.year) return false;
        return true;
      });
      return matchingPapers.length > 0;
    });

    paperCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'subject' : 'subjects'}`;
    paperList.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML =
        'No matching RDVV MBA papers found for these filters.<br />Try clearing the year/track filter or submit a paper.';
      paperList.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'subject-card';

      const matchingPapers = item.papers.filter((p) => {
        if (filterState.year !== 'all' && p.year !== filterState.year) return false;
        return true;
      });

      const top = document.createElement('div');
      top.className = 'subject-top';
      top.innerHTML = `
        <div class="subject-badges">
          <span class="code-badge">${item.code}</span>
          <span class="track-badge">${item.track}</span>
        </div>
        <span class="subject-sem">Semester ${item.sem}</span>
      `;

      const title = document.createElement('h3');
      title.className = 'subject-name';
      title.textContent = item.name;

      const yearsRow = document.createElement('div');
      yearsRow.className = 'paper-years';

      matchingPapers.forEach((paper) => {
        if (paper.pdfUrl) {
          yearsRow.appendChild(
            createPdfPillGroup(
              paper.year,
              paper.pdfUrl,
              `${item.code}-${paper.year}.pdf`,
              `Download ${item.code} (${paper.year}) PDF`
            )
          );
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'year-btn';
          btn.textContent = paper.year;
          btn.addEventListener('click', () => {
            openSubmitModal({
              sem: `Semester ${item.sem}`,
              year: paper.year,
              subject: `${item.code} ${item.name}`,
            });
            showToast(`PDF not linked yet for ${item.code} (${paper.year})`);
          });
          yearsRow.appendChild(btn);
        }
      });

      card.append(top, title, yearsRow);
      paperList.appendChild(card);
    });
  }

  // Hero search opens drawer
  heroSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    filterState.query = heroSearchInput.value;
    drawerSearchInput.value = heroSearchInput.value;
    openDrawer('all', 'papers');
  });

  heroSearchInput.addEventListener('input', () => {
    filterState.query = heroSearchInput.value;
    drawerSearchInput.value = heroSearchInput.value;
    if (pyqDrawer.classList.contains('is-open')) {
      renderArchive();
    }
  });

  drawerSearchInput.addEventListener('input', () => {
    filterState.query = drawerSearchInput.value;
    heroSearchInput.value = drawerSearchInput.value;
    renderArchive();
  });

  drawerModeSwitch.addEventListener('click', (e) => {
    const tab = e.target.closest('.mode-tab');
    if (!tab) return;
    filterState.view = tab.dataset.view;
    syncDrawerUI();
    renderArchive();
  });

  semTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-chip');
    if (!btn) return;
    filterState.sem = btn.dataset.sem;
    syncDrawerUI();
    renderArchive();
  });

  [yearFilter, specFilter].forEach((sel) => {
    sel.addEventListener('change', () => {
      filterState.year = yearFilter.value;
      filterState.track = specFilter.value;
      renderArchive();
    });
  });

  document.querySelectorAll('[data-open-sem]').forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn.dataset.openSem, 'papers'));
  });

  document.getElementById('heroSyllabusBtn').addEventListener('click', () => openDrawer('all', 'syllabus'));
  document.getElementById('mobileSyllabusBtn').addEventListener('click', () => openDrawer('all', 'syllabus'));

  drawerClose.addEventListener('click', closeDrawer);

  // =========================================================
  // Unified Modal (Submit PYQ / About Us / Feedback)
  // =========================================================
  const INFO_PANELS = {
    about: {
      kicker: 'BabuMastana · About Us',
      title: 'Built for RDVV MBA Students',
      body: 'An uncluttered, ad-free archive dedicated exclusively to Rani Durgavati Vishwavidyalaya (RDVV), Jabalpur MBA students.',
      points: [
        '<strong>No Clutter, No Ads:</strong> Skip multi-course portals and jump straight to MBA Semesters 1–4.',
        '<strong>Instant Search & Filters:</strong> Filter papers by subject code, year (2020–2026), or specialization track.',
        '<strong>Student-Driven:</strong> Built so batchmates can share verified PYQs and official semester syllabi cleanly.',
      ],
    },
    feedback: {
      kicker: 'BabuMastana · Community',
      title: 'Share Feedback',
      body: 'Spotted a missing subject, wrong paper link, or have an idea to make this archive better for RDVV MBA students?',
    },
  };

  function resetModalPanels() {
    modalInfo.hidden = true;
    modalForm.hidden = true;
    feedbackForm.hidden = true;
    modalSuccess.hidden = true;
  }

  function showModalBackdrop() {
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    closeMobileMenu();
  }

  function openInfoModal(key) {
    const panel = INFO_PANELS[key] || INFO_PANELS.about;
    resetModalPanels();
    modalKicker.textContent = panel.kicker;
    modalTitle.textContent = panel.title;
    modalBody.textContent = panel.body;

    if (key === 'feedback') {
      feedbackForm.reset();
      feedbackForm.hidden = false;
    } else {
      modalInfoList.innerHTML = (panel.points || []).map((p) => `<li>${p}</li>`).join('');
      modalInfo.hidden = false;
    }
    showModalBackdrop();
  }

  function openSubmitModal(prefill = {}) {
    resetModalPanels();
    modalKicker.textContent = 'RDVV Jabalpur · MBA';
    modalTitle.textContent = 'Submit a Question Paper';
    modalBody.textContent =
      'Have an RDVV MBA question paper PDF? Paste a Google Drive link or paper details below to contribute it to the archive.';
    modalForm.reset();
    modalForm.hidden = false;
    if (prefill.sem) reqSemester.value = prefill.sem;
    if (prefill.year) reqYear.value = prefill.year;
    if (prefill.subject) reqSubject.value = prefill.subject;
    showModalBackdrop();
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-info]').forEach((btn) => {
    btn.addEventListener('click', () => openInfoModal(btn.dataset.info));
  });

  modalBrowseBtn.addEventListener('click', () => {
    closeModal();
    openDrawer('all', 'papers');
  });

  document.getElementById('openSubmitBtn').addEventListener('click', () => openSubmitModal());
  document.getElementById('heroSubmitBtn').addEventListener('click', () => openSubmitModal());
  document.getElementById('mobileSubmitBtn').addEventListener('click', () => openSubmitModal());

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    modalForm.hidden = true;
    modalSuccessText.innerHTML =
      'Submitted! You can also attach PDFs directly inside the <code>papers/</code> folder and link them in <code>app.js</code>.';
    modalSuccess.hidden = false;
  });

  feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    feedbackForm.hidden = true;
    modalSuccessText.textContent = 'Thanks for your feedback! It helps make BabuMastana better for RDVV MBA students.';
    modalSuccess.hidden = false;
  });

  function closeMobileMenu() {
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeDrawer();
      closeMobileMenu();
    }
  });
})();
