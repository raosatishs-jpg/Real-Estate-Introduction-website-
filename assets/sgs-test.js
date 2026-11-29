(function () {
  'use strict';

  var STORAGE_KEY = 'sgs_state_v1';
  var QUESTIONS   = window.SGS_QUESTIONS;
  var DIMENSIONS  = window.SGS_DIMENSIONS;
  var NICHES      = window.SGS_NICHES;

  var state = { niche: null, answers: {} };
  var currentStep = 'intro'; // 'intro' | 'niche' | numeric question index (0-based, as string)

  var $ = function (id) { return document.getElementById(id); };
  var stepIntro    = document.querySelector('.sgs-step[data-step="intro"]');
  var stepNiche    = document.querySelector('.sgs-step[data-step="niche"]');
  var stepQuestion = document.querySelector('.sgs-step[data-step="question"]');
  var progressWrap = $('sgsProgressWrap');
  var bottomNav     = $('sgsBottomNav');
  var nextBtn       = $('sgsNextBtn');
  var backBtn       = $('sgsBackBtn');

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.answers) { state = parsed; }
      }
    } catch (e) { /* ignore corrupt storage */ }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  function answeredCount() {
    return Object.keys(state.answers).length;
  }

  function showStep(step) {
    currentStep = step;
    var isIntro = step === 'intro';
    stepIntro.classList.toggle('active', isIntro);
    stepNiche.classList.toggle('active', step === 'niche');
    stepQuestion.classList.toggle('active', typeof step === 'number');

    progressWrap.classList.toggle('d-none', isIntro);
    bottomNav.classList.toggle('d-none', isIntro);

    if (step === 'niche') {
      renderNicheSelection();
      updateProgress(0, QUESTIONS.length, 'Sub-niche', 'Before you begin');
      backBtn.style.visibility = 'hidden';
      nextBtn.disabled = !state.niche;
    } else if (typeof step === 'number') {
      renderQuestion(step);
      updateProgress(step + 1, QUESTIONS.length, dimLabelFor(step), 'Question ' + (step + 1) + ' of ' + QUESTIONS.length);
      backBtn.style.visibility = 'visible';
      nextBtn.disabled = !state.answers[QUESTIONS[step].id];
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function dimLabelFor(qIndex) {
    var dimKey = QUESTIONS[qIndex].dim;
    var dim = DIMENSIONS.filter(function (d) { return d.key === dimKey; })[0];
    return dim ? dim.label : '';
  }

  function updateProgress(current, total, dimText, label) {
    var pct = total ? Math.round((current / total) * 100) : 0;
    $('sgsProgressFill').style.width = pct + '%';
    $('sgsProgressLabel').textContent = label;
    $('sgsProgressDim').textContent = dimText;
  }

  function renderNicheSelection() {
    var cards = stepNiche.querySelectorAll('.sgs-niche-card');
    cards.forEach(function (card) {
      var input = card.querySelector('input');
      card.classList.toggle('selected', state.niche === input.value);
    });
  }

  function renderQuestion(index) {
    var q = QUESTIONS[index];
    var dim = DIMENSIONS.filter(function (d) { return d.key === q.dim; })[0];

    $('qDimLabel').textContent = dim.label + ' - Question ' + ((index % 5) + 1) + ' of 5';
    $('qDimQuestion').textContent = dim.question;
    $('qText').textContent = q.text;
    $('qExampleText').textContent = q.examples[state.niche] || '';
    $('qMeaning').textContent = q.meaning;

    var scaleBtns = stepQuestion.querySelectorAll('.sgs-scale-btn');
    var selected = state.answers[q.id];
    scaleBtns.forEach(function (btn) {
      var on = !!selected && parseInt(btn.getAttribute('data-value'), 10) === selected; // !! stops unanswered boxes flipping colour
      btn.classList.toggle('selected', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function goNext() {
    if (currentStep === 'intro') {
      showStep('niche');
      return;
    }
    if (currentStep === 'niche') {
      if (!state.niche) return;
      saveState();
      showStep(0);
      return;
    }
    if (typeof currentStep === 'number') {
      var isLast = currentStep === QUESTIONS.length - 1;
      if (isLast) {
        finishAssessment();
        return;
      }
      showStep(currentStep + 1);
    }
  }

  function goBack() {
    if (currentStep === 'niche') {
      showStep('intro');
      return;
    }
    if (typeof currentStep === 'number') {
      if (currentStep === 0) { showStep('niche'); }
      else { showStep(currentStep - 1); }
    }
  }

  function finishAssessment() {
    saveState();
    try {
      sessionStorage.setItem('sgs_result_v1', JSON.stringify(state));
    } catch (e) { /* ignore */ }
    nextBtn.disabled = true;
    nextBtn.innerHTML = 'Calculating your score&hellip;';
    window.location.href = '/workbooks/standing-gap-score/results/';
  }

  // ── Resume / start-over helpers ───────────────────────────
  function hasProgress() {
    return !!state.niche || answeredCount() > 0;
  }

  function resumeAssessment() {
    var firstUnanswered = QUESTIONS.findIndex(function (q) { return !state.answers[q.id]; });
    if (!state.niche) { showStep('niche'); }
    else if (firstUnanswered === -1) { finishAssessment(); }
    else { showStep(firstUnanswered); }
  }

  function startOver() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    try { sessionStorage.removeItem('sgs_result_v1'); } catch (e) { /* ignore */ }
    state = { niche: null, answers: {} };
    $('sgsResumeWrap').style.display = 'none';
    showStep('niche');
  }

  // Saved progress is offered in the banner (Resume / Start Over); otherwise begin fresh.
  function beginAssessment() { showStep('niche'); }

  // ── Event wiring ──────────────────────────────────────────
  $('sgsStartBtn').addEventListener('click', beginAssessment);
  $('sgsResumeBtn').addEventListener('click', resumeAssessment);
  $('sgsRestartBtn').addEventListener('click', startOver);
  window.addEventListener('pageshow', function (e) { if (e.persisted) { window.location.reload(); } });

  stepNiche.querySelectorAll('.sgs-niche-card input').forEach(function (input) {
    input.addEventListener('change', function () {
      state.niche = input.value;
      saveState();
      renderNicheSelection();
      nextBtn.disabled = false;
    });
  });

  stepQuestion.querySelectorAll('.sgs-scale-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var q = QUESTIONS[currentStep];
      state.answers[q.id] = parseInt(btn.getAttribute('data-value'), 10);
      saveState();
      renderQuestion(currentStep);
      nextBtn.disabled = false;
    });
  });

  nextBtn.addEventListener('click', goNext);
  backBtn.addEventListener('click', goBack);

  // ── Init ──────────────────────────────────────────────────
  loadState();
  if (hasProgress()) {
    var done = answeredCount();
    $('sgsResumeMeta').textContent = done > 0
      ? done + ' of ' + QUESTIONS.length + ' questions answered - pick up where you left off, or start fresh.'
      : 'Pick up right where you left off, or start fresh.';
    $('sgsResumeWrap').style.display = 'flex';
    $('sgsStartBtn').style.display = 'none';
  }
  showStep('intro');
})();
