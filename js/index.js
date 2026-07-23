/* ---------------- index.html: Landing / presentación ---------------- */

function renderTeam(){
  const el = document.getElementById('teamGrid');
  el.innerHTML = BARBERS.map(b => `
    <div class="team-card">
      <div class="team-avatar">${b.initials}</div>
      <div class="team-info">
        <div class="team-name">${b.name}</div>
        <div class="team-role">${b.role}</div>
        <div class="team-bio">${b.bio}</div>
      </div>
    </div>
  `).join('');
}

function renderServicesShowcase(){
  const el = document.getElementById('showcaseList');
  el.innerHTML = SERVICES.map(s => {
    const priceHtml = s.price !== null
      ? `<div class="showcase-price">${formatMoney(s.price)}</div>`
      : `<div class="showcase-price note">${s.priceNote}</div>`;
    return `
      <div class="showcase-item">
        <div class="showcase-main">
          <div class="showcase-name">${s.name}</div>
          ${s.description ? `<div class="showcase-desc">${s.description}</div>` : ''}
          <div class="showcase-duration">${iconClock()} ${s.duration} min</div>
        </div>
        ${priceHtml}
      </div>
    `;
  }).join('');
}

/* Cada visita a la landing arranca una reserva nueva */
clearBooking();

renderTeam();
renderServicesShowcase();
