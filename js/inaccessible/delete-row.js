/**
 * Inaccessible Delete Row
 * Removes a row on click but does not manage focus afterward.
 * Focus drops to document body — keyboard users lose their place in the page.
 */
(function () {
  document.querySelectorAll('.fake-table-row .btn-delete').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var row = btn.closest('.fake-table-row');
      if (row) row.remove();
    });
  });
})();
