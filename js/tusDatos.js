/* ---------------- tusDatos.html: Tus datos ---------------- */

const booking = requireBookingFields(['serviceId','barberId','dateISO','time'], 'servicio.html');

function renderRecap(){
  if(!booking) return;
  const service = getSelectedService(booking);
  const barber = getSelectedBarber(booking);
  const date = getSelectedDate(booking);
  const el = document.getElementById('bookingRecap');
  el.innerHTML = `
    <div class="ric-icon">${iconClock()}</div>
    <div class="ric-text">
      <b>${service.name}</b> · ${formatMoney(service.price)}<br>
      con <b>${barber.name}</b> · ${formatDateLong(date)} a las <b>${booking.time}</b> hs
    </div>`;
}

function clearFieldError(inputId, errId){
  document.getElementById(inputId).classList.remove('error');
  document.getElementById(errId).classList.remove('show');
}

function validateForm(){
  let valid = true;
  const name = document.getElementById('inpName').value.trim();
  const phone = document.getElementById('inpPhone').value.trim();
  const email = document.getElementById('inpEmail').value.trim();

  if(name.length < 3){
    document.getElementById('inpName').classList.add('error');
    document.getElementById('errName').classList.add('show');
    valid = false;
  } else clearFieldError('inpName','errName');

  if(!/^[0-9+\s()-]{6,}$/.test(phone)){
    document.getElementById('inpPhone').classList.add('error');
    document.getElementById('errPhone').classList.add('show');
    valid = false;
  } else clearFieldError('inpPhone','errPhone');

  if(email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    document.getElementById('inpEmail').classList.add('error');
    document.getElementById('errEmail').classList.add('show');
    valid = false;
  } else clearFieldError('inpEmail','errEmail');

  return valid;
}

function bindFormInputs(){
  const inpName = document.getElementById('inpName');
  const inpPhone = document.getElementById('inpPhone');
  const inpEmail = document.getElementById('inpEmail');
  inpName.value = booking.name || '';
  inpPhone.value = booking.phone || '';
  inpEmail.value = booking.email || '';
  inpName.addEventListener('input', ()=> clearFieldError('inpName','errName'));
  inpPhone.addEventListener('input', ()=> clearFieldError('inpPhone','errPhone'));
  inpEmail.addEventListener('input', ()=> clearFieldError('inpEmail','errEmail'));
}

document.getElementById('btnBack').addEventListener('click', ()=>{
  window.location.href = 'fecha y hora.html';
});

document.getElementById('btnNext').addEventListener('click', ()=>{
  if(!validateForm()) return;
  saveBooking({
    name: document.getElementById('inpName').value.trim(),
    phone: document.getElementById('inpPhone').value.trim(),
    email: document.getElementById('inpEmail').value.trim()
  });
  window.location.href = 'confirmacion.html';
});

if(booking){
  renderProgress(4);
  renderRecap();
  bindFormInputs();
}
