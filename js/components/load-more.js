/**
 * Accessible Load More
 * Appends new cards on click, then moves focus to the first new card and
 * announces the load via a polite live region.
 */
(function () {
  const newCards = [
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

  const btn = document.getElementById('load-more-btn');
  const grid = document.getElementById('discoveries-grid');
  const status = document.querySelector('[data-load-status]');
  if (!btn || !grid) return;

  btn.addEventListener('click', function () {
    const added = [];
    newCards.forEach(function (data) {
      const card = document.createElement('a');
      card.href = '/data/accessible.html';
      card.className = 'card card-link';
      card.innerHTML =
        '<img src="' + data.img + '" alt="" class="card-image">' +
        '<div class="card-body"><h3>' + data.title + '</h3><p>' + data.body + '</p></div>';
      grid.appendChild(card);
      added.push(card);
    });

    btn.hidden = true;
    if (status) status.textContent = added.length + ' more discoveries loaded.';
    if (added[0]) added[0].focus();
  });
})();
