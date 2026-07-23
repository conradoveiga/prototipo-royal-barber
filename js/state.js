/* ---------------- Datos del negocio ---------------- */

const SERVICES = [
  {
    id: 'barba',
    name: 'Corte de Barba',
    description: 'Corte o perfilado de barba',
    duration: 20,
    price: 390,
    icon: 'razor'
  },
  {
    id: 'cabello',
    name: 'Corte de Cabello',
    description: 'Corte de cabello de cualquier estilo, desde el clásico a tijera hasta el fade',
    duration: 30,
    price: 590,
    icon: 'scissors'
  },
  {
    id: 'cabello-barba',
    name: 'Corte de Cabello y Barba',
    description: 'Corte de cabello y barba. ¡Puede ser perfilada o con fade!',
    duration: 45,
    price: 690,
    icon: 'combo'
  },
  {
    id: 'femenino',
    name: 'Corte Femenino / Cabellera Larga',
    description: null,
    duration: 55,
    price: 800,
    icon: 'scissors'
  },
  {
    id: 'cejas',
    name: 'Perfilado de Cejas',
    description: 'Perfilado de cejas a navaja',
    duration: 5,
    price: null,
    priceNote: 'El precio final puede variar cuando visites el negocio.',
    icon: 'razor'
  }
];

const BARBERS = [
  {
    id: 'osvaldo',
    name: 'Osvaldo García',
    initials: 'OG',
    role: 'Barbero Senior',
    bio: '+20 años de experiencia en cortes clásicos y afeitado a navaja.'
  },
  {
    id: 'lucho',
    name: 'Lucho',
    initials: 'L',
    role: 'Especialista en Fades',
    bio: 'Referente en degradés, diseños y estilos modernos.'
  },
  {
    id: 'keo',
    name: 'Keo',
    initials: 'K',
    role: 'Barba & Cuidado Facial',
    bio: 'Experto en barba, perfilado de cejas y afeitado tradicional.'
  }
];

/* ---------------- Recorrido de páginas (wizard multi-página) ---------------- */

const PAGE_STEPS = [
  { file: 'servicio.html',      label: 'Servicio' },
  { file: 'profesional.html',   label: 'Peluquero' },
  { file: 'fecha y hora.html',  label: 'Fecha y hora' },
  { file: 'tusDatos.html',      label: 'Tus datos' },
  { file: 'confirmacion.html',  label: 'Confirmación' }
];

const DOW_SHORT = ['DOM','LUN','MAR','MIÉ','JUE','VIE','SÁB'];
const DOW_LONG  = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const MONTHS    = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

const ALL_TIMES = [
  '10:00','10:30','11:00','11:30','12:00','12:30',
  '13:00','13:30','14:00','14:30','15:00','15:30',
  '16:00','16:30','17:00','17:30','18:00','18:30',
  '19:00','19:30','20:00'
];

/* ---------------- Persistencia entre páginas (localStorage) ---------------- */

const BOOKING_KEY = 'royalBarberBooking';

function loadBooking(){
  try{
    return JSON.parse(localStorage.getItem(BOOKING_KEY)) || {};
  }catch(e){
    return {};
  }
}

function saveBooking(partial){
  const booking = Object.assign(loadBooking(), partial);
  localStorage.setItem(BOOKING_KEY, JSON.stringify(booking));
  return booking;
}

function clearBooking(){
  localStorage.removeItem(BOOKING_KEY);
}

function getSelectedService(booking){
  return SERVICES.find(s => s.id === booking.serviceId) || null;
}

function getSelectedBarber(booking){
  return BARBERS.find(b => b.id === booking.barberId) || null;
}

function getSelectedDate(booking){
  return booking.dateISO ? new Date(booking.dateISO) : null;
}

/** Redirige a `redirectTo` si a la reserva le falta algún campo de `fields`. */
function requireBookingFields(fields, redirectTo){
  const booking = loadBooking();
  const missing = fields.some(f => !booking[f]);
  if(missing){
    window.location.href = redirectTo;
    return null;
  }
  return booking;
}

/* ---------------- Barra de progreso compartida ---------------- */

function renderProgress(activeStep){
  const el = document.getElementById('progress');
  if(!el) return;
  el.innerHTML = PAGE_STEPS.map((p,i)=>{
    const n = i+1;
    let cls = 'progress-step';
    if(n < activeStep) cls += ' done';
    else if(n === activeStep) cls += ' active';
    const inner = n < activeStep
      ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M4 12.5L9.5 18L20 6" stroke="#141414" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      : n;
    return `<div class="${cls}">
      <div class="progress-circle">${inner}</div>
      <div class="progress-label">${p.label}</div>
    </div>`;
  }).join('');
}

/* ---------------- Íconos compartidos ---------------- */

function iconScissors(){
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle>
    <line x1="20" y1="4" x2="8.12" y2="15.88"></line>
    <line x1="14.47" y1="14.48" x2="20" y2="20"></line>
    <line x1="8.12" y1="8.12" x2="12" y2="12"></line>
  </svg>`;
}
function iconCombo(){
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 6H4a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h1"></path>
    <path d="M5 11v6a5 5 0 0 0 10 0v-6"></path>
    <line x1="8" y1="11" x2="8" y2="6"></line>
    <line x1="12" y1="11" x2="12" y2="6"></line>
    <line x1="16" y1="11" x2="16" y2="6"></line>
  </svg>`;
}
function iconRazor(){
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 3l9 9"></path>
    <path d="M12 12l7 7a2.5 2.5 0 0 0 3.5-3.5L15 8"></path>
    <path d="M3 3l3-1 1 3-3 3-3-1z"></path>
  </svg>`;
}
function iconClock(){
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></svg>`;
}

const SERVICE_ICONS = {
  scissors: iconScissors,
  combo: iconCombo,
  razor: iconRazor
};

/* ---------------- Helpers ---------------- */

function nextDays(n){
  const days = [];
  const today = new Date();
  today.setHours(0,0,0,0);
  for(let i=0;i<n;i++){
    const d = new Date(today);
    d.setDate(today.getDate()+i);
    days.push(d);
  }
  return days;
}

function sameDate(a,b){
  return a && b && a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate();
}

function hashStr(s){
  let h = 0;
  for(let i=0;i<s.length;i++){ h = (h*31 + s.charCodeAt(i)) >>> 0; }
  return h;
}

function isSlotAvailable(dateObj, time){
  const key = dateObj.toDateString()+'_'+time;
  return hashStr(key) % 100 >= 28; // ~28% de horarios ocupados, determinístico
}

function timePeriod(t){
  const h = parseInt(t.split(':')[0],10);
  if(h < 13) return 'manana';
  if(h < 18) return 'tarde';
  return 'noche';
}

function formatMoney(n){
  if(n === null || n === undefined) return 'A convenir';
  return '$' + n.toLocaleString('es-AR');
}

function formatDateLong(d){
  const dow = DOW_LONG[d.getDay()];
  return `${dow[0].toUpperCase()}${dow.slice(1)} ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
}
