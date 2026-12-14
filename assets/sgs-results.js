(function () {
  'use strict';

  var QUESTIONS  = window.SGS_QUESTIONS;
  var DIMENSIONS = window.SGS_DIMENSIONS;
  var LEVELS     = window.SGS_LEVELS;
  var NICHES     = window.SGS_NICHES;

  var NAVY = '#002147', GOLD = '#CDAF63';
  var TIER_LOW = '#8C6E28', TIER_MID = '#CDAF63', TIER_HIGH = '#002147';

  function loadResult() {
    try {
      var raw = sessionStorage.getItem('sgs_result_v1') || localStorage.getItem('sgs_state_v1');
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.answers || !parsed.niche) return null;
      var answeredAll = QUESTIONS.every(function (q) { return !!parsed.answers[q.id]; });
      if (!answeredAll) return null;
      return parsed;
    } catch (e) { return null; }
  }

  function computeScores(state) {
    var byDim = {};
    DIMENSIONS.forEach(function (d) { byDim[d.key] = 0; });

    QUESTIONS.forEach(function (q) {
      byDim[q.dim] += (state.answers[q.id] || 0);
    });

    var total = Object.keys(byDim).reduce(function (sum, k) { return sum + byDim[k]; }, 0);

    var ranked = DIMENSIONS.map(function (d) {
      return { key: d.key, label: d.label, score: byDim[d.key] };
    }).sort(function (a, b) { return b.score - a.score; });

    var level = LEVELS.filter(function (l) { return total >= l.min && total <= l.max; })[0] || LEVELS[0];

    return { byDim: byDim, total: total, strongest: ranked[0], weakest: ranked[ranked.length - 1], level: level };
  }

  // Score tier → colour + label + note (used for bars, tags, notes)
  function scoreTier(score) {
    if (score <= 10) {
      return { color: TIER_LOW, text: TIER_LOW,   label: 'Low',        note: 'Low - this gap is costing you visibility, referrals, or standing right now.' };
    }
    if (score <= 15) {
      return { color: TIER_MID, text: TIER_LOW, label: 'Developing', note: 'Developing - some presence here, but inconsistent.' };
    }
    return   { color: TIER_HIGH, text: TIER_HIGH, label: 'Strong',     note: 'Strong - this dimension is working in your favour.' };
  }

  // The workbook's own paragraph for this dimension and score band (1-10 low, 11-15 mid, 16-25 high)
  function dimNote(tier, d) {
    var text = tier.label === 'Low' ? d.low : tier.label === 'Developing' ? d.mid : d.high;
    return text ? tier.label + ' - ' + text : tier.note;
  }

  function hexToRgba(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  function nextStepCopy(result) {
    var lowDims = ['visibility', 'recognition', 'positioning'];
    var isLowSideWeakest = lowDims.indexOf(result.weakest.key) !== -1;
    if (isLowSideWeakest) {
      return 'Your Visibility, Recognition, or Positioning score is your lowest - start with Build the Bridge (Book 2), which closes The Standing Gap by turning your Singular Position into a Singular Signal the market can find.';
    }
    return 'Your Trust or Standing score is your lowest - start with The Trusted Advisor Method (Book 1), which closes The Identity Gap so the trust you build actually converts into standing.';
  }

  function buildDonut(result) {
    var c = 2 * Math.PI * 54, len = c * result.total / 125, el = document.getElementById('rDonut');
    var ring = '<circle cx="64" cy="64" r="54" fill="none" stroke-width="11" ';
    el.innerHTML = ring + 'stroke="rgba(255,255,255,.14)"/>' +
      ring + 'stroke="' + GOLD + '" stroke-dasharray="' + len + ' ' + c + '" transform="rotate(-90 64 64)"/>';
    el.setAttribute('aria-label', 'Overall score ' + result.total + ' out of 125');
  }

  function buildRadar(result) {
    var cx = 220, cy = 190, R = 130, n = DIMENSIONS.length, s = '', el = document.getElementById('rRadar');
    function pt(i, v) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return [cx + R * v / 25 * Math.cos(a), cy + R * v / 25 * Math.sin(a)];
    }
    function poly(f) { return DIMENSIONS.map(function (d, i) { return pt(i, f(d)).join(','); }).join(' '); }
    [5, 10, 15, 20, 25].forEach(function (v) {
      s += '<polygon points="' + poly(function () { return v; }) + '" fill="none" stroke="rgba(0,33,71,.12)"/>';
    });
    DIMENSIONS.forEach(function (d, i) {
      var e = pt(i, 25), l = pt(i, 29), side = Math.abs(l[0] - cx) < 5 ? 0 : (l[0] > cx ? 1 : -1);
      // side labels sit above (upper pair) or below (lower pair) their corner so they stay inside the drawing
      var y = side === 0 ? l[1] + 4 : (l[1] < cy ? l[1] - 14 : l[1] + 14);
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="rgba(0,33,71,.12)"/>' +
        '<text x="' + l[0] + '" y="' + y + '" text-anchor="middle">' + d.label + '</text>';
    });
    s += '<polygon points="' + poly(function (d) { return result.byDim[d.key]; }) +
      '" fill="rgba(205,175,99,.28)" stroke="' + GOLD + '" stroke-width="2.5"/>';
    DIMENSIONS.forEach(function (d, i) {
      var p = pt(i, result.byDim[d.key]);
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + NAVY + '" stroke="' + GOLD + '" stroke-width="2"/>';
    });
    el.innerHTML = s;
    el.setAttribute('aria-label', DIMENSIONS.map(function (d) { return d.label + ' ' + result.byDim[d.key] + ' out of 25'; }).join(', '));
  }

  function render(state) {
    var result = computeScores(state);

    document.getElementById('rTotalScore').textContent = result.total;
    document.getElementById('rLevel').textContent = result.level.level;
    document.getElementById('rFocus').textContent = result.level.focus;
    document.getElementById('rAction').textContent = result.level.action;

    // Strongest / weakest (with colour-coded mini bars)
    var sTier = scoreTier(result.strongest.score), wTier = scoreTier(result.weakest.score);
    document.getElementById('rStrongest').textContent = result.strongest.label + ' (' + result.strongest.score + '/25)';
    document.getElementById('rWeakest').textContent = result.weakest.label + ' (' + result.weakest.score + '/25)';
    var sBar = document.getElementById('rStrongestBar');
    var wBar = document.getElementById('rWeakestBar');
    sBar.style.background = sTier.color; sBar.style.width = Math.round((result.strongest.score / 25) * 100) + '%';
    wBar.style.background = wTier.color; wBar.style.width = Math.round((result.weakest.score / 25) * 100) + '%';

    var dimWrap = document.getElementById('rDimensions');
    dimWrap.innerHTML = '';
    DIMENSIONS.forEach(function (d) {
      var score = result.byDim[d.key];
      var pct = Math.round((score / 25) * 100);
      var tier = scoreTier(score);
      var row = document.createElement('div');
      row.className = 'sgs-dim-row';
      row.innerHTML =
        '<div class="sgs-dim-row-head">' +
          '<span class="sgs-dim-name">' + d.label +
            '<span class="sgs-dim-tag" style="color:' + tier.text + ';background:' + hexToRgba(tier.color, 0.16) + '">' + tier.label + '</span>' +
          '</span>' +
          '<span class="sgs-dim-score" style="color:' + tier.text + '">' + score + ' / 25</span>' +
        '</div>' +
        '<div class="sgs-dim-track"><div class="sgs-dim-fill" style="background:' + tier.color + '"></div></div>' +
        '<p class="sgs-dim-note">' + dimNote(tier, d) + '</p>';
      dimWrap.appendChild(row);
      // animate width after insert
      var fill = row.querySelector('.sgs-dim-fill');
      fill.style.width = pct + '%';
    });

    buildDonut(result);
    buildRadar(result);

    var weakestDim = DIMENSIONS.filter(function (d) { return d.key === result.weakest.key; })[0];
    document.getElementById('rGapTitle').textContent = weakestDim.gap.title;
    document.getElementById('rGapQuestion').textContent = weakestDim.gap.question;
    document.getElementById('rGapRoot').textContent = weakestDim.gap.rootCause;
    document.getElementById('rGapRemedy').textContent = weakestDim.gap.remedy;

    var symptomsWrap = document.getElementById('rGapSymptoms');
    symptomsWrap.innerHTML = '';
    weakestDim.gap.symptoms.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      symptomsWrap.appendChild(li);
    });

    document.getElementById('rNextStepCopy').textContent = nextStepCopy(result);
  }

  var state = loadResult();
  if (!state) {
    document.getElementById('sgsEmptyState').classList.remove('d-none');
  } else {
    // Reveal first so the chart canvases have a measurable size before Chart.js draws.
    document.getElementById('sgsResults').classList.remove('d-none');
    render(state);
  }

  var retakeBtn = document.getElementById('rRetakeBtn');
  if (retakeBtn) {
    retakeBtn.addEventListener('click', function () {
      try {
        localStorage.removeItem('sgs_state_v1');
        sessionStorage.removeItem('sgs_result_v1');
      } catch (e) { /* ignore */ }
      window.location.href = '/workbooks/standing-gap-score/';
    });
  }
})();
