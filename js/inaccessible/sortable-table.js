/**
 * Inaccessible Sortable Table
 * Mouse-only sorting — header cells have no tabindex and no key handlers.
 * Click to toggle ascending/descending; keyboard users have no way to activate.
 */
(function () {
  document.querySelectorAll('.fake-table-cell.sortable').forEach(function (cell) {
    cell.addEventListener('click', function () {
      var table = cell.closest('.fake-table');
      var headerRow = cell.closest('.fake-table-header');
      var colIndex = parseInt(cell.getAttribute('data-sort-col'), 10);
      var sortType = cell.getAttribute('data-sort-type');
      var currentDirection = cell.getAttribute('data-sort-direction');
      var newDirection = currentDirection === 'ascending' ? 'descending' : 'ascending';

      headerRow.querySelectorAll('.fake-table-cell.sortable').forEach(function (other) {
        if (other !== cell) other.removeAttribute('data-sort-direction');
      });

      cell.setAttribute('data-sort-direction', newDirection);

      var rows = Array.from(table.querySelectorAll('.fake-table-row'));
      rows.sort(function (a, b) {
        var aText = a.children[colIndex].textContent.trim();
        var bText = b.children[colIndex].textContent.trim();
        if (sortType === 'number') {
          var aNum = parseFloat(aText.replace(/,/g, '').replace(/[^0-9.\-]/g, ''));
          var bNum = parseFloat(bText.replace(/,/g, '').replace(/[^0-9.\-]/g, ''));
          return newDirection === 'ascending' ? aNum - bNum : bNum - aNum;
        }
        var cmp = aText.localeCompare(bText);
        return newDirection === 'ascending' ? cmp : -cmp;
      });

      rows.forEach(function (row) { table.appendChild(row); });
    });
  });
})();
