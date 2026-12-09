// formulario.js - Zuply Lógica Segura y Centralizada

const SCRIPT_URL_SEGURO = "https://script.google.com/macros/s/AKfycbzxQoAhYD1jmBBdpWoqEIxcOqb8xGjMy_55mQ4_BOU1rNvP2Dyuuozxvy3G2imm-JC_qg/exec";
const CONSENT_VERSION = "2026-12-08"; // cambiar cuando cambie el texto del aviso de privacidad

// 1. BASE DE DATOS NACIONAL Y FILTRADO DINÁMICO ───
// 👇 Diccionario de datos real con las 16 regiones y todas las comunas de Chile
const comunasPorRegion = {
  "AYP": ["Arica", "Camarones", "General Lagos", "Putre"],
  "TAP": ["Alto Hospicio", "Iquique", "Camiña", "Colchane", "Huara", "Pica", "Pozo Almonte"],
  "ANF": ["Antofagasta", "Mejillones", "Sierra Gorda", "Taltal", "Calama", "Ollagüe", "San Pedro de Atacama", "María Elena", "Tocopilla"],
  "ATC": ["Chañaral", "Diego de Almagro", "Caldera", "Copiapó", "Tierra Amarilla", "Alto del Carmen", "Freirina", "Huasco", "Vallenar"],
  "COQ": ["Canela", "Illapel", "Los Vilos", "Salamanca", "Andacollo", "Coquimbo", "La Higuera", "La Serena", "Paihuano", "Vicuña", "Combarbalá", "Monte Patria", "Ovalle", "Punitaqui", "Río Hurtado"],
  "VAL": ["Isla de Pascua", "Calle Larga", "Los Andes", "Rinconada", "San Esteban", "Limache", "Olmué", "Quilpué", "Villa Alemana", "Cabildo", "La Ligua", "Papudo", "Petorca", "Zapallar", "Hijuelas", "La Calera", "Nogales", "Quillota", "San Antonio", "Algarrobo", "Cartagena", "El Quisco", "El Tabo", "Santo Domingo", "Catemu", "Llaillay", "Panquehue", "Putaendo", "San Felipe", "Santa María", "Casablanca", "Juan Fernández", "Puchuncaví", "Quintero", "Valparaíso", "Viña del Mar", "Concón"],
  "RM": ["Alhué", "Buin", "Calera de Tango", "Cerrillos", "Cerro Navia", "Colina", "Conchalí", "El Bosque", "El Monte", "Estación Central", "Huechuraba", "Independencia", "Isla de Maipo", "La Cisterna", "La Florida", "La Granja", "La Pintana", "La Reina", "Lampa", "Las Condes", "Lo Barnechea", "Lo Espejo", "Lo Prado", "Macul", "Maipú", "Melipilla", "Ñuñoa", "Padre Hurtado", "Paine", "Pedro Aguirre Cerda", "Peñaflor", "Peñalolén", "Pirque", "Providencia", "Pudahuel", "Puente Alto", "Quilicura", "Quinta Normal", "Recoleta", "Renca", "San Bernardo", "San Joaquín", "San José de Maipo", "San Miguel", "San Pedro", "San Ramón", "Santiago", "Talagante", "Tiltil", "Vitacura"],
  "OHI": ["Rancagua", "Codegua", "Coinco", "Coltauco", "Doñihue", "Graneros", "Las Cabras", "Machalí", "Malloa", "Mostazal", "Olivar", "Peumo", "Pichidegua", "Quinta de Tilcoco", "Rengo", "Requínoa", "San Vicente", "La Estrella", "Litueche", "Marchihue", "Navidad", "Paredones", "Pichilemu", "Chépica", "Chimbarongo", "Lolol", "Nancagua", "Palmilla", "Peralillo", "Placilla", "Pumanque", "San Fernando", "Santa Cruz"],
  "MAU": ["Talca", "Constitución", "Curepto", "Empedrado", "Maule", "Pelarco", "Pencahue", "Río Claro", "San Clemente", "San Rafael", "Cauquenes", "Chanco", "Pelluhue", "Curicó", "Hualañé", "Licantén", "Molina", "Rauco", "Romeral", "Sagrada Familia", "Teno", "Vichuquén", "Linares", "Colbún", "Longaví", "Parral", "Retiro", "San Javier", "Villa Alegre", "Yerbas Buenas"],
  "NUB": ["Chillán", "Bulnes", "Chillán Viejo", "El Carmen", "Pemuco", "Pinto", "Quillón", "San Ignacio", "Yungay", "Quirihue", "Cobquecura", "Coelemu", "Ninhue", "Portezuelo", "Ránquil", "Trehuaco", "San Carlos", "Coihueco", "San Fabián", "San Nicolás"],
  "BIO": ["Concepción", "Coronel", "Chiguayante", "Florida", "Hualpén", "Hualqui", "Lota", "Penco", "San Pedro de la Paz", "Santa Juana", "Talcahuano", "Tomé", "Lebu", "Arauco", "Cañete", "Contulmo", "Curanilahue", "Los Álamos", "Tirúa", "Los Ángeles", "Antuco", "Cabrero", "Laja", "Mulchén", "Nacimiento", "Negrete", "Quilaco", "Quilleco", "San Rosendo", "Santa Bárbara", "Tucapel", "Yumbel", "Alto Biobío"],
  "ARA": ["Temuco", "Carahue", "Cunco", "Curarrehue", "Freire", "Galvarino", "Gorbea", "Lautaro", "Loncoche", "Melipeuco", "Nueva Imperial", "Padre Las Casas", "Perquenco", "Pitrufquén", "Pucón", "Saavedra", "Teodoro Schmidt", "Toltén", "Vilcún", "Villarrica", "Cholchol", "Angol", "Collipulli", "Curacautín", "Ercilla", "Lonquimay", "Los Sauces", "Lumaco", "Purén", "Renaico", "Traiguén", "Victoria"],
  "LR": ["Valdivia", "Corral", "Lanco", "Los Lagos", "Máfil", "Mariquina", "Paillaco", "Panguipulli", "La Unión", "Futrono", "Lago Ranco", "Río Bueno"],
  "LL": ["Puerto Montt", "Calbuco", "Cochamó", "Fresia", "Frutillar", "Los Muermos", "Llanquihue", "Maullín", "Puerto Varas", "Castro", "Ancud", "Chonchi", "Curaco de Vélez", "Dalcahue", "Puqueldón", "Queilén", "Quellón", "Quemchi", "Quinchao", "Osorno", "Puerto Octay", "Purranque", "Puyehue", "Río Negro", "San Juan de la Costa", "San Pablo", "Chaitén", "Futaleufú", "Hualaihué", "Palena"],
  "AYS": ["Coyhaique", "Lago Verde", "Aisén", "Cisnes", "Guaitecas", "Cochrane", "O'Higgins", "Tortel", "Chile Chico", "Río Ibáñez"],
  "MAG": ["Punta Arenas", "Laguna Blanca", "Río Verde", "San Gregorio", "Cabo de Hornos", "Antártica", "Porvenir", "Primavera", "Timaukel", "Natales", "Torres del Paine"]
};

function filtrarComunas() {
  const regionSelect = document.getElementById("region");
  const comunaSelect = document.getElementById("comuna");
  const regionSeleccionada = regionSelect.value;

  comunaSelect.innerHTML = '<option value="" disabled selected>📍 Selecciona tu comuna</option>';

  if (regionSeleccionada && comunasPorRegion[regionSeleccionada]) {
    comunaSelect.disabled = false;
    comunasPorRegion[regionSeleccionada].forEach(comuna => {
      const option = document.createElement("option");
      option.value = comuna;
      option.textContent = comuna;
      comunaSelect.appendChild(option);
    });
  } else {
    comunaSelect.disabled = true;
  }
}

// 2. Animación del contador
function animateCounter(el, target, duration = 1800) {
  // 1. Leemos lo que hay actualmente en pantalla. Si no es un número o es 0, partimos de 0.
  // Eliminamos puntos de miles para poder parsearlo correctamente (.replace(/\./g, ''))
  const currentText = el.textContent.replace(/\./g, '');
  const startValue = parseInt(currentText, 10) || 0;
  
  // Si el nuevo total es igual o menor al que ya mostramos, no animamos nada
  if (target <= startValue) {
    el.textContent = target.toLocaleString('es-CL');
    return;
  }

  // Calculamos la diferencia exacta que aumentó
  const change = target - startValue;
  let startTime = 0;

  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    
    // Aplicamos el mismo efecto de aceleración/desaceleración (Cubic Ease Out)
    const eased = 1 - Math.pow(1 - progress, 3);
    
    // El nuevo valor es: El valor inicial + (el progreso * lo que aumentó)
    const currentValue = Math.floor(startValue + (eased * change));
    
    el.textContent = currentValue.toLocaleString('es-CL');
    
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      // Al finalizar, aseguramos el número exacto por si los decimales varían
      el.textContent = target.toLocaleString('es-CL');
    }
  };
  
  requestAnimationFrame(step);
}

// 3. Carga dinámica del contador vía JSONP (Evita bloqueos CORS de forma limpia)
function loadCounter() {
  // Limpiar scripts de consultas anteriores para no saturar el DOM
  const oldScript = document.getElementById('jsonp-counter-script');
  if (oldScript) oldScript.remove();

  const script = document.createElement("script");
  script.id = 'jsonp-counter-script';
  script.src = SCRIPT_URL_SEGURO + "?callback=updateCounter&t=" + new Date().getTime();
  document.body.appendChild(script);
}

function updateCounter(data) {
  const cntEl = document.getElementById('cnt-1');
  if (cntEl && data && data.count !== undefined) {
    animateCounter(cntEl, data.count);
  }
}

// Inicializar observador del contador al cargar el DOM
document.addEventListener("DOMContentLoaded", () => {
  const cntEl = document.getElementById('cnt-1');
  if (cntEl) {
    const cntObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadCounter();
        cntObserver.disconnect();
        // Refresco cada 60 s y solo si la pestaña está visible (antes: cada 5 s,
        // lo que saturaba el límite de ejecuciones simultáneas de Apps Script
        // y podía hacer fallar el registro de leads en horas peak).
        setInterval(() => {
          if (document.visibilityState === 'visible') loadCounter();
        }, 60000);
      }
    });
    cntObserver.observe(cntEl);
  }

  // Activar efectos de revelado al hacer scroll
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  reveals.forEach(el => revealObserver.observe(el));

  activarValidacionEnVivo();
});

// 3b. VALIDACIÓN EN VIVO DE NOMBRE Y EMAIL ───
// Dominios con errores de tipeo frecuentes -> sugerencia
const SUGERENCIAS_DOMINIO = {
  'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com',
  'gmail.co': 'gmail.com', 'gmail.cl': 'gmail.com', 'gmail.con': 'gmail.com', 'gmaill.com': 'gmail.com',
  'hotmial.com': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'hotmail.con': 'hotmail.com',
  'outlok.com': 'outlook.com', 'outlook.co': 'outlook.com', 'outlook.con': 'outlook.com',
  'yaho.com': 'yahoo.com', 'yahoo.co': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'icloud.co': 'icloud.com'
};

// Devuelve { error, sugerencia } explicando qué está mal en el correo
function diagnosticarEmail(valor) {
  const email = valor.trim();
  if (!email) return { error: 'Escribe tu correo. Ejemplo: nombre@gmail.com' };
  if (/\s/.test(email)) return { error: 'El correo no puede tener espacios.' };
  const partes = email.split('@');
  if (partes.length === 1) return { error: 'Falta la @. Ejemplo: nombre@gmail.com' };
  if (partes.length > 2) return { error: 'El correo tiene más de una @. Debe tener solo una.' };
  const [usuario, dominio] = partes;
  if (!usuario) return { error: 'Falta lo que va antes de la @. Ejemplo: nombre@gmail.com' };
  if (!dominio) return { error: 'Falta lo que va después de la @. Ejemplo: @gmail.com' };
  if (!dominio.includes('.')) return { error: 'Falta el final del correo, por ejemplo .com o .cl (ej: @gmail.com)' };
  if (dominio.startsWith('.') || dominio.includes('..')) return { error: 'Revisa lo que va después de la @: hay un punto de más.' };
  const extension = dominio.split('.').pop();
  if (extension.length < 2) return { error: 'El final del correo está incompleto. Debe terminar en algo como .com o .cl' };
  if (!/^[a-zA-Z0-9.-]+$/.test(dominio)) return { error: 'Lo que va después de la @ tiene caracteres no válidos (tildes, ñ o símbolos).' };
  if (email.length > 120) return { error: 'El correo es demasiado largo.' };
  const sugerido = SUGERENCIAS_DOMINIO[dominio.toLowerCase()];
  if (sugerido) return { error: '', sugerencia: usuario + '@' + sugerido };
  return { error: '' };
}

function validarCampo(id) {
  const input = document.getElementById(id);
  const msg = document.getElementById(id + '-error');
  if (!input || !msg) return true;

  let error = '';
  let sugerencia = null;
  if (id === 'nombre') {
    if (!input.value.trim()) error = 'Escribe tu nombre.';
  } else if (id === 'email') {
    const r = diagnosticarEmail(input.value);
    error = r.error;
    sugerencia = r.sugerencia || null;
  }

  input.dataset.tocado = '1';
  msg.textContent = '';
  if (error) {
    msg.textContent = error;
  } else if (sugerencia) {
    // Aviso amable (no bloquea): ofrece corregir con un clic
    msg.append('¿Quisiste decir ');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = sugerencia;
    btn.addEventListener('click', () => { input.value = sugerencia; validarCampo(id); });
    msg.append(btn, '?');
  }
  msg.classList.toggle('visible', Boolean(error || sugerencia));
  input.classList.toggle('invalid', Boolean(error));
  input.setAttribute('aria-invalid', error ? 'true' : 'false');
  return !error;
}

function activarValidacionEnVivo() {
  ['nombre', 'email'].forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;
    // Al salir del campo: revisar y explicar el error
    input.addEventListener('blur', () => { if (input.value.trim()) validarCampo(id); });
    // Mientras escribe: si ya mostramos un error, se actualiza y desaparece apenas queda bien
    input.addEventListener('input', () => { if (input.dataset.tocado) validarCampo(id); });
  });
  ['region', 'comuna'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => { el.classList.remove('invalid'); mostrarError(''); });
  });
}

// 4. ENVÍO DEL FORMULARIO DE REGISTRO DE LEADS ───
async function handleSignup() {
  const nombreInput = document.getElementById('nombre');
  const emailInput = document.getElementById('email');
  const regionInput = document.getElementById('region'); 
  const comunaInput = document.getElementById('comuna');

  const nombre = nombreInput.value.trim();
  const email = emailInput.value.trim();
  const regionText = regionInput.options[regionInput.selectedIndex]?.text || ''; 
  const comuna = comunaInput.value;

  // Valida todo y muestra cada error debajo de su campo
  const okNombre = validarCampo('nombre');
  const okEmail = validarCampo('email');
  let okUbicacion = true;
  [regionInput, comunaInput].forEach(el => {
    if (!el.value) {
      okUbicacion = false;
      el.classList.add('invalid');
      el.style.animation = 'shake 0.4s ease';
      setTimeout(() => { el.style.animation = ''; }, 450);
    } else {
      el.classList.remove('invalid');
    }
  });

  if (!okNombre || !okEmail || !okUbicacion) {
    if (!okUbicacion && okNombre && okEmail) mostrarError('Selecciona tu región y tu comuna.');
    const primero = !okNombre ? nombreInput : (!okEmail ? emailInput : (!regionInput.value ? regionInput : comunaInput));
    primero.focus();
    return;
  }

  const consentInput = document.getElementById('consent');
  if (!consentInput || !consentInput.checked) {
    mostrarError('Para avisarte necesitamos que aceptes el uso de tus datos.');
    return;
  }
  mostrarError('');

  const boton = document.querySelector('.btn-signup');
  const textoOriginalBoton = boton.innerHTML;
  boton.innerHTML = '⌛ Procesando...';
  boton.disabled = true;

  try {
    const datosFormulario = {
      tipo: 'lead',
      nombre: nombre,
      email: email,
      region: regionText,
      comuna: comuna,
      consent: true,
      consentVersion: CONSENT_VERSION,
      website: (document.getElementById('website') || {}).value || '' // campo trampa
    };

    const resp = await fetch(SCRIPT_URL_SEGURO, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // evita el preflight CORS
      body: JSON.stringify(datosFormulario)
    });
    const resultado = await resp.json();

    // Antes se mostraba "éxito" sin revisar la respuesta: si el servidor fallaba, el lead se perdía en silencio.
    if (resultado.status !== 'success') {
      throw new Error('Respuesta no exitosa del servidor');
    }

    document.getElementById('form-content').style.display = 'none';
    document.getElementById('success-state').style.display = 'block';
    loadCounter();

  } catch (error) {
    console.error('Error en registro:', error);
    mostrarError('No pudimos registrarte. Revisa tus datos o inténtalo en unos minutos.');
    boton.innerHTML = textoOriginalBoton;
    boton.disabled = false;
  }
}

function mostrarError(msg) {
  const el = document.getElementById('form-error');
  if (!el) return;
  el.textContent = msg;
  el.style.display = msg ? 'block' : 'none';
}
