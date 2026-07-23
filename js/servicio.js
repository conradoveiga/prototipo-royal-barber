/* ---------------- servicio.html: Elegir servicio ---------------- */

const booking = loadBooking();
let selectedServiceId = booking.serviceId || null;

function renderServices(){
  const el = document.getElementById('serviceList');
  el.innerHTML = SERVICES.map(s=>{
    const selected = selectedServiceId === s.id;
    const priceHtml = s.price !== null
      ? `<div class="service-price">${formatMoney(s.price)}</div>`
      : `<div class="service-price-note">${s.priceNote}</div>`;
    return `<div class="service-card ${selected?'selected':''}" data-id="${s.id}">
      <div class="service-icon">${SERVICE_ICONS[s.icon]()}</div>
      <div class="service-info">
        <div class="service-name">${s.name}</div>
        ${s.description ? `<div class="service-desc">${s.description}</div>` : ''}
        <div class="service-meta">${iconClock()} ${s.duration} min</div>
      </div>
      ${priceHtml}
      <div class="service-radio"></div>
    </div>`;
  }).join('');

  el.querySelectorAll('.service-card').forEach(card=>{
    card.addEventListener('click', ()=>{
      selectedServiceId = card.dataset.id;
      renderServices();
      updateNextButton();
    });
  });
}

function updateNextButton(){
  document.getElementById('btnNext').disabled = !selectedServiceId;
}

document.getElementById('btnBack').addEventListener('click', ()=>{
  window.location.href = 'index.html';
});

document.getElementById('btnNext').addEventListener('click', ()=>{
  if(!selectedServiceId) return;
  saveBooking({ serviceId: selectedServiceId });
  window.location.href = 'profesional.html';
});

renderProgress(1);
renderServices();
updateNextButton();
