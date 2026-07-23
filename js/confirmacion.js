/* ---------------- confirmacion.html: Confirmación ---------------- */

const booking = requireBookingFields(['serviceId','barberId','dateISO','time','name','phone'], 'servicio.html');

function renderConfirmation(){
  if(!booking) return;

  if(!booking.code){
    booking.code = 'RB-' + Math.floor(1000 + Math.random()*9000);
    saveBooking({ code: booking.code });
  }
  document.getElementById('bookingCode').textContent = '#' + booking.code;

  const service = getSelectedService(booking);
  const barber = getSelectedBarber(booking);
  const date = getSelectedDate(booking);

  const rows = [
    ['Servicio', service.name],
    ['Peluquero', barber.name],
    ['Fecha', formatDateLong(date)],
    ['Horario', booking.time + ' hs'],
    ['Duración', service.duration + ' min'],
    ['Cliente', booking.name],
    ['Teléfono', booking.phone],
  ];
  if(booking.email) rows.push(['Email', booking.email]);

  let html = rows.map(([label,value])=>`
    <div class="summary-row">
      <span class="s-label">${label}</span>
      <span class="s-value">${value}</span>
    </div>`).join('');

  html += `<div class="summary-row total">
      <span class="s-label">Total</span>
      <span class="s-value">${formatMoney(service.price)}</span>
    </div>`;

  document.getElementById('summaryCard').innerHTML = html;
}

document.getElementById('btnRestart').addEventListener('click', ()=>{
  clearBooking();
  window.location.href = 'index.html';
});

if(booking){
  renderProgress(5);
  renderConfirmation();
}
