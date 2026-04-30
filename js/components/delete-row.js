/**
 * Accessible Delete Row
 * Removes a table row, then moves focus to the next row's delete button.
 * Falls back to the previous row, then the section heading, when no next row exists.
 * Announces the removal via a polite live region.
 */
(function () {
  function announce(message) {
    var live = document.querySelector('[data-delete-live]');
    if (live) live.textContent = message;
  }

  document.querySelectorAll('.btn-delete').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var row = btn.closest('tr');
      if (!row) return;
      var nameCell = row.querySelector('th[scope="row"]');
      var label = nameCell ? nameCell.textContent.trim() : 'Item';

      var focusTarget;
      var nextRow = row.nextElementSibling;
      var prevRow = row.previousElementSibling;
      if (nextRow) {
        focusTarget = nextRow.querySelector('.btn-delete');
      } else if (prevRow) {
        focusTarget = prevRow.querySelector('.btn-delete');
      } else {
        focusTarget = document.getElementById('moons-heading');
        if (focusTarget && !focusTarget.hasAttribute('tabindex')) {
          focusTarget.setAttribute('tabindex', '-1');
        }
      }

      row.remove();
      announce(label + ' removed from the list.');
      if (focusTarget) focusTarget.focus();
    });
  });
})();
