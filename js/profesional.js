/* ---------------- profesional.html: Elegir peluquero ---------------- */

const booking = requireBookingFields(['serviceId'], 'servicio.html');
let selectedBarberId = booking ? (booking.barberId || null) : null;

function renderBarbers(){
  const el = document.getElementById('barberList');
  el.innerHTML = BARBERS.map(b=>{
    const selected = selectedBarberId === b.id;
    return `<div class="barber-card ${selected?'selected':''}" data-id="${b.id}">
      <div class="barber-avatar">${b.initials}</div>
      <div class="barber-info">
        <div class="barber-name">${b.name}</div>
        <div class="barber-role">${b.role}</div>
        <div class="barber-bio">${b.bio}</div>
      </div>
      <div class="barber-radio"></div>
    </div>`;
  }).join('');

  el.querySelectorAll('.barber-card').forEach(card=>{
    card.addEventListener('click', ()=>{
      selectedBarberId = card.dataset.id;
      renderBarbers();
      updateNextButton();
    });
  });
}

function updateNextButton(){
  document.getElementById('btnNext').disabled = !selectedBarberId;
}

document.getElementById('btnBack').addEventListener('click', ()=>{
  window.location.href = 'servicio.html';
});

document.getElementById('btnNext').addEventListener('click', ()=>{
  if(!selectedBarberId) return;
  saveBooking({ barberId: selectedBarberId });
  window.location.href = 'fecha y hora.html';
});

if(booking){
  renderProgress(2);
  renderBarbers();
  updateNextButton();
}
