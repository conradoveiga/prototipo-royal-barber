/* ---------------- fecha y hora.html: Elegir fecha y hora ---------------- */

const booking = requireBookingFields(['serviceId','barberId'], 'servicio.html');

let selectedDate = booking && booking.dateISO ? new Date(booking.dateISO) : null;
let selectedTime = booking ? (booking.time || null) : null;
let filter = 'todos';

function renderDateStrip(){
  const el = document.getElementById('dateStrip');
  const days = nextDays(7);
  if(!selectedDate){
    selectedDate = days.find(d=>d.getDay()!==0) || days[0];
  }
  el.innerHTML = days.map(d=>{
    const isSunday = d.getDay()===0;
    const selected = sameDate(d, selectedDate);
    return `<div class="date-chip ${selected?'selected':''} ${isSunday?'disabled':''}" data-date="${d.toISOString()}">
      <span class="dow">${DOW_SHORT[d.getDay()]}</span>
      <span class="dnum">${d.getDate()}</span>
      <span class="dmonth">${MONTHS[d.getMonth()].slice(0,3)}</span>
    </div>`;
  }).join('');

  el.querySelectorAll('.date-chip').forEach(chip=>{
    if(chip.classList.contains('disabled')) return;
    chip.addEventListener('click', ()=>{
      selectedDate = new Date(chip.dataset.date);
      selectedTime = null;
      renderDateStrip();
      renderSlots();
      updateNextButton();
    });
  });
}

function renderFilters(){
  const el = document.getElementById('filterRow');
  const filters = [
    {id:'todos', label:'Todos'},
    {id:'manana', label:'Mañana'},
    {id:'tarde', label:'Tarde'},
    {id:'noche', label:'Noche'}
  ];
  el.innerHTML = filters.map(f=>`<div class="filter-pill ${filter===f.id?'active':''}" data-f="${f.id}">${f.label}</div>`).join('');
  el.querySelectorAll('.filter-pill').forEach(p=>{
    p.addEventListener('click', ()=>{
      filter = p.dataset.f;
      renderFilters();
      renderSlots();
    });
  });
}

function renderSlots(){
  const el = document.getElementById('slotGrid');
  if(!selectedDate){ el.innerHTML=''; return; }

  let times = ALL_TIMES.slice();
  if(filter !== 'todos'){
    times = times.filter(t => timePeriod(t) === filter);
  }

  if(times.length === 0){
    el.innerHTML = `<div class="empty-hint" style="grid-column:1/-1">No hay horarios en este rango</div>`;
    return;
  }

  el.innerHTML = times.map(t=>{
    const available = isSlotAvailable(selectedDate, t);
    const selected = selectedTime === t;
    let cls = 'slot-btn';
    if(!available) cls += ' unavailable';
    else if(selected) cls += ' selected';
    return `<div class="${cls}" data-t="${t}" ${!available?'aria-disabled="true"':''}>${t}</div>`;
  }).join('');

  el.querySelectorAll('.slot-btn:not(.unavailable)').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      selectedTime = btn.dataset.t;
      renderSlots();
      updateNextButton();
    });
  });
}

function updateNextButton(){
  document.getElementById('btnNext').disabled = !(selectedDate && selectedTime);
}

document.getElementById('btnBack').addEventListener('click', ()=>{
  window.location.href = 'profesional.html';
});

document.getElementById('btnNext').addEventListener('click', ()=>{
  if(!(selectedDate && selectedTime)) return;
  saveBooking({ dateISO: selectedDate.toISOString(), time: selectedTime });
  window.location.href = 'tusDatos.html';
});

if(booking){
  renderProgress(3);
  renderDateStrip();
  renderFilters();
  renderSlots();
  updateNextButton();
}
