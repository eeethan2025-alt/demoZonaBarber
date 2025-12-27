// Año dinámico
document.getElementById('year').textContent = new Date().getFullYear();

// Configuración WhatsApp
const WHATSAPP_NUMBER = '59895534446'; // tu número sin "+"
const WHATSAPP_MESSAGE = 'Hola, quiero reservar un turno en la barbería.';

function buildWhatsAppLink(number, message){
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function setupButtons(){
  const link = buildWhatsAppLink(WHATSAPP_NUMBER, WHATSAPP_MESSAGE);
  ['btnReservaHero','btnReservaHorarios','btnReservaContacto'].forEach(id=>{
    const btn=document.getElementById(id);
    if(btn){ btn.href=link; btn.target='_blank'; btn.rel='noopener'; }
  });
}
setupButtons();

// Galería escalable
const cortes = [
  {src:'imag/corte1.jpg.jpeg',caption:'Degradado clásico'},
  {src:'imag/corte2.jpg.jpeg',caption:'Pompadour moderno'},
  {src:'imag/corte3.jpg.jpeg',caption:'Buzz cut'},
  {src:'imag/corte4.jpg.jpeg',caption:'Perfilado de barba'}
];
const grid=document.getElementById('galeriaGrid');
cortes.forEach(c=>{
  const fig=document.createElement('figure');
  const img=document.createElement('img');
  img.src=c.src; img.alt=c.caption;
  const cap=document.createElement('figcaption');
  cap.textContent=c.caption;
  fig.appendChild(img); fig.appendChild(cap);
  grid.appendChild(fig);
});
