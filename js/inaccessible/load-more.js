/**
 * Inaccessible Load More
 * Appends new cards on click. Focus stays on the button (default browser behavior).
 * No live region — screen reader users get no notification that anything changed.
 * New cards mirror the existing fake-card pattern: tabbable divs with click-only handlers.
 */
(function () {
  var newCards = [
    {
      img: '/images/neptune-hero.webp',
      title: 'The Predicted Planet',
      body: 'Neptune was the first planet discovered through mathematics rather than observation — Urbain Le Verrier predicted its position from anomalies in Uranus’s orbit before it was ever seen.'
    },
    {
      img: '/images/great-dark-spot.webp',
      title: 'Diamond Rain',
      body: 'Extreme pressures deep inside Neptune are thought to break down methane into hydrogen and carbon, forming showers of diamonds that sink toward the planet’s core.'
    },
    {
      img: '/images/triton.webp',
      title: 'Voyager 2’s Grand Tour',
      body: 'Voyager 2 remains the only spacecraft to visit Neptune. Its 1989 flyby revealed the Great Dark Spot, six previously unknown moons, and Triton’s active geysers.'
    }
  ];

  var btn = document.getElementById('fake-load-more-btn');
  var grid = document.getElementById('fake-discoveries-grid');
  if (!btn || !grid) return;

  btn.addEventListener('click', function () {
    newCards.forEach(function (data) {
      var card = document.createElement('div');
      card.className = 'card';
      card.tabIndex = 0;
      card.style.cursor = 'pointer';
      card.addEventListener('click', function () {
        location.href = '/data/inaccessible.html';
      });
      card.innerHTML =
        '<img src="' + data.img + '" alt="" class="card-image">' +
        '<div class="card-body"><h3>' + data.title + '</h3><p>' + data.body + '</p></div>';
      grid.appendChild(card);
    });

    btn.style.display = 'none';
    // No focus shift, no announcement — keyboard users have no idea what just happened
  });
})();
