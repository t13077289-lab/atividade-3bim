// Acessibilidade: toggles via data attributes no <html>
const root = document.documentElement;
const btnContrast = document.getElementById('btn-contrast');
const btnFont = document.getElementById('btn-font');
const btnSpacing = document.getElementById('btn-spacing');

btnContrast.addEventListener('click', ()=>{
  const state = root.getAttribute('data-high-contrast') === 'true';
  root.setAttribute('data-high-contrast', (!state).toString());
  btnContrast.setAttribute('aria-pressed', String(!state));
});

btnFont.addEventListener('click', ()=>{
  const state = root.getAttribute('data-large-font') === 'true';
  root.setAttribute('data-large-font', (!state).toString());
  btnFont.setAttribute('aria-pressed', String(!state));
});

btnSpacing.addEventListener('click', ()=>{
  const state = root.getAttribute('data-wide-spacing') === 'true';
  root.setAttribute('data-wide-spacing', (!state).toString());
  btnSpacing.setAttribute('aria-pressed', String(!state));
});

// Leitura de voz com pausa/retomada
let speech = null;
let speaking = false;

const btnSpeak = document.getElementById('btn-speak');
const btnPause = document.createElement('button');
btnPause.id = 'btn-pause';
btnPause.innerText = 'Pausar/Retomar';
btnPause.style.marginLeft = '0.5rem';
btnSpeak.parentNode.appendChild(btnPause);

btnSpeak.addEventListener('click', ()=>{
  if (speaking) return; // evita múltiplas instâncias
  const main = document.getElementById('maincontent');
  const content = Array.from(main.querySelectorAll('h1,h2,h3,p,label,li')).map(n=>n.innerText).join('\n');
  speech = new SpeechSynthesisUtterance(content);
  speech.lang = 'pt-BR';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
  speaking = true;
  speech.onend = () => { speaking = false; };
});

btnPause.addEventListener('click', ()=>{
  if (!speech) return;
  if (window.speechSynthesis.speaking) {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    } else {
      window.speechSynthesis.pause();
    }
  }
});

// Cálculo de risco
const form = document.getElementById('forecast-form');
const alertsList = document.getElementById('alerts');

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const rain = parseFloat(document.getElementById('rain').value) || 0;
  const river = parseFloat(document.getElementById('river').value) || 0;
  const drainage = parseInt(document.getElementById('drainage').value) || 5;
  const score = (rain * 1.5) + (river * 20) - (drainage * 5);
  let message = 'Risco baixo.';
  if (score > 60) message = 'Risco ALTO de enchente.';
  else if (score > 30) message = 'Risco moderado.';
  alertsList.innerHTML = `<li>${message} (índice: ${Math.round(score)})</li>`;
});

// Mapbox — substitua pelo seu token
if (window.mapboxgl) {
  mapboxgl.accessToken = 'pk.eyJ1IjoiZGVtb3VzZXIiLCJhIjoiY2t2cG42d3BhMGFrcDJ2cGFjd3k0eXF0ayJ9.xZVY3Qz7aRfi6cL4Dc0XYA';
  const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [-46.6333, -23.5505],
    zoom: 12
  });
  map.addControl(new mapboxgl.NavigationControl());
  new mapboxgl.Marker({color: 'red'})
    .setLngLat([-46.6333, -23.5505])
    .setPopup(new mapboxgl.Popup().setText('Centro de São Paulo'))
    .addTo(map);
}
