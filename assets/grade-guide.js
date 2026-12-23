/* Grade guide: the grade each marked 4XES2 unit paper (out of 50) reaches on Pearson's newest raw boundaries for the main paper.
   Boundaries come from the page (work/grade-boundaries.json); nothing is estimated here. */
(function () {
  'use strict';
  var root = document.querySelector('[data-grade-guide]');
  if (!root) return;
  var data = JSON.parse(root.getAttribute('data-grade-guide'));
  var form = root.querySelector('form'), out = root.querySelector('[data-grade-result]');
  function grade(total, b) { for (var g = 9; g >= 1; g--) if (total >= b[g]) return g; return 0; }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var html = '', any = false;
    Object.keys(data.units).forEach(function (u) {
      var unit = data.units[u], v = form[u].value.trim();
      if (v === '') return;
      var t = parseInt(v, 10);
      if (!(t >= 0 && t <= unit.max)) { html += '<p>' + unit.name + ': enter a mark between 0 and ' + unit.max + '.</p>'; return; }
      any = true;
      var b = unit.boundaries, g = grade(t, b), safe = grade(t - data.teacher_buffer_marks, b), next = g < 9 ? b[g + 1] - t : 0;
      html += '<h3>' + unit.name + ': ' + t + ' / ' + unit.max + ' = ' + (g ? 'grade ' + g : 'below grade 1') + '</h3><ul><li>' +
        (g < 9 ? next + ' more mark' + (next === 1 ? '' : 's') + ' would reach grade ' + (g + 1) + '.' : 'At or above the grade 9 boundary.') +
        '</li><li>With a ' + data.teacher_buffer_marks + '-mark teacher buffer, the secure grade is ' + (safe ? safe : 'below grade 1') + '.</li></ul>';
    });
    out.hidden = false;
    out.innerHTML = (html || '<p>Enter at least one unit mark.</p>') + (any ? '<p class="muted">On the ' + data.series_label +
      ' boundaries. A guide only: it does not predict or guarantee a future exam grade.</p>' : '');
  });
})();
