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
// Reglas del correo (las mismas se verifican de nuevo en el servidor / Apps Script):
//  1 una sola @ · 2 máx. 64 antes de la @, 255 después, 320 en total · 3 sin espacios
//  4 antes de la @: letras sin tilde, números, punto, guion, guion bajo y + · 5 sin punto al inicio/final ni ".."
//  6 sin tildes, ñ, comillas, paréntesis, barras, etc. · 7 dominio con extensión válida y que reciba correo (DNS MX)
//  8 partes del dominio: letras, números y guion, sin guion al inicio/final · 9 dominio sin ".." ni punto al inicio/final

const SUGERENCIAS_DOMINIO = {
  'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com',
  'gmail.co': 'gmail.com', 'gmail.cl': 'gmail.com', 'gmail.con': 'gmail.com', 'gmaill.com': 'gmail.com',
  'gmail.cm': 'gmail.com', 'gmail.om': 'gmail.com',
  'hotmial.com': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'hotmail.con': 'hotmail.com',
  'outlok.com': 'outlook.com', 'outlook.co': 'outlook.com', 'outlook.con': 'outlook.com',
  'yaho.com': 'yahoo.com', 'yahoo.co': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'icloud.co': 'icloud.com'
};

const LOCAL_PERMITIDO = /^[A-Za-z0-9._+-]$/;
const DOMINIO_PERMITIDO = /^[A-Za-z0-9.-]$/;

function primerCaracterInvalido(texto, patron) {
  for (const ch of texto) { if (!patron.test(ch)) return ch; }
  return null;
}

function describirCaracter(ch) {
  if (/[áéíóúÁÉÍÓÚüÜ]/.test(ch)) return '«' + ch + '» (no se permiten tildes)';
  if (/[ñÑ]/.test(ch)) return '«' + ch + '» (no se permite la ñ)';
  if (ch === ',') return '«,» (¿quisiste poner un punto?)';
  return '«' + ch + '»';
}

// Revisa las reglas de formato (1 a 6, 8 y 9). Devuelve { error, sugerencia }.
function diagnosticarEmail(valor) {
  const email = valor.trim();
  if (!email) return { error: 'Escribe tu correo. Ejemplo: nombre@gmail.com' };
  if (email.length > 320) return { error: 'El correo es demasiado largo (máximo 320 caracteres).' };
  if (/\s/.test(email)) return { error: 'El correo no puede tener espacios.' };

  const arrobas = (email.match(/@/g) || []).length;
  if (arrobas === 0) return { error: 'Falta la @. Ejemplo: nombre@gmail.com' };
  if (arrobas > 1) return { error: 'El correo tiene ' + arrobas + ' @. Debe tener solo una.' };

  const [usuario, dominio] = email.split('@');

  // Antes de la @
  if (!usuario) return { error: 'Falta lo que va antes de la @. Ejemplo: nombre@gmail.com' };
  if (usuario.length > 64) return { error: 'Lo que va antes de la @ es demasiado largo (' + usuario.length + ' caracteres; máximo 64).' };
  const malLocal = primerCaracterInvalido(usuario, LOCAL_PERMITIDO);
  if (malLocal) return { error: 'Antes de la @ hay un carácter no permitido: ' + describirCaracter(malLocal) + '. Usa letras, números, punto (.), guion (-), guion bajo (_) o +.' };
  if (usuario.startsWith('.')) return { error: 'Lo que va antes de la @ no puede empezar con punto.' };
  if (usuario.endsWith('.')) return { error: 'Lo que va antes de la @ no puede terminar con punto (justo antes de la @).' };
  if (usuario.includes('..')) return { error: 'Antes de la @ hay dos puntos seguidos (..). Deja solo uno.' };

  // Después de la @
  if (!dominio) return { error: 'Falta lo que va después de la @. Ejemplo: @gmail.com' };
  if (dominio.length > 255) return { error: 'Lo que va después de la @ es demasiado largo (máximo 255 caracteres).' };
  const malDominio = primerCaracterInvalido(dominio, DOMINIO_PERMITIDO);
  if (malDominio) return { error: 'Después de la @ hay un carácter no permitido: ' + describirCaracter(malDominio) + '. Solo se permiten letras, números, guion (-) y punto (.).' };
  if (dominio.startsWith('.')) return { error: 'Lo que va después de la @ no puede empezar con punto.' };
  if (dominio.endsWith('.')) return { error: 'El correo no puede terminar con punto. Ejemplo: nombre@gmail.com' };
  if (dominio.includes('..')) return { error: 'Después de la @ hay dos puntos seguidos (..). Deja solo uno.' };
  if (!dominio.includes('.')) return { error: 'Falta la extensión después de la @, por ejemplo .com o .cl (ej: @gmail.com).' };

  const partes = dominio.split('.');
  for (const parte of partes) {
    if (parte.length > 63) return { error: 'Una parte del dominio es demasiado larga (máximo 63 caracteres entre puntos).' };
    if (parte.startsWith('-') || parte.endsWith('-')) return { error: 'Después de la @, «' + parte + '» no puede empezar ni terminar con guion (-).' };
  }
  const extension = partes[partes.length - 1];
  if (!/^[A-Za-z]{2,63}$/.test(extension)) return { error: 'La extensión «.' + extension + '» no es válida. Debe ser solo letras, como .com, .cl u .org.' };

  const sugerido = SUGERENCIAS_DOMINIO[dominio.toLowerCase()];
  if (sugerido) return { error: '', sugerencia: usuario + '@' + sugerido };
  return { error: '' };
}

// Regla 7: ¿el dominio existe y recibe correo? (consulta DNS pública, registros MX)
// Devuelve 'ok' | 'no_existe' | 'sin_correo' | 'desconocido' (si no se pudo consultar, NO se bloquea:
// el servidor vuelve a verificar).
const cacheDominios = new Map();
async function verificarDominioCorreo(dominio) {
  const clave = dominio.toLowerCase();
  if (cacheDominios.has(clave)) return cacheDominios.get(clave);
  const control = new AbortController();
  const temporizador = setTimeout(() => control.abort(), 4000);
  try {
    const r = await fetch('https://dns.google/resolve?type=MX&name=' + encodeURIComponent(clave), { signal: control.signal });
    if (!r.ok) return 'desconocido';
    const d = await r.json();
    let res;
    if (d.Status === 3) {
      res = 'no_existe';
    } else if (d.Status !== 0) {
      return 'desconocido';
    } else {
      const mx = (d.Answer || []).filter(a => a.type === 15);
      const reciben = mx.filter(a => !/^0\s+\.?$/.test(String(a.data).trim())); // "0 ." = declara que NO recibe correo
      res = reciben.length > 0 ? 'ok' : 'sin_correo';
    }
    cacheDominios.set(clave, res);
    return res;
  } catch (e) {
    return 'desconocido';
  } finally {
    clearTimeout(temporizador);
  }
}

function mensajeDominio(resultado, dominio) {
  if (resultado === 'no_existe') return 'El dominio «' + dominio + '» no existe. Revisa lo que va después de la @.';
  if (resultado === 'sin_correo') return 'El dominio «' + dominio + '» no recibe correos. Revisa lo que va después de la @.';
  return '';
}

// Pinta (o limpia) el mensaje debajo de un campo. Si hay sugerencia, ofrece corregir con un clic.
function pintarMensaje(id, error, sugerencia) {
  const input = document.getElementById(id);
  const msg = document.getElementById(id + '-error');
  if (!input || !msg) return;
  msg.textContent = '';
  if (error) msg.append(error);
  if (sugerencia) {
    msg.append((error ? ' ' : '') + '¿Quisiste decir ');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = sugerencia;
    btn.addEventListener('click', () => { input.value = sugerencia; validarCampo(id, true); });
    msg.append(btn, '?');
  }
  msg.classList.toggle('visible', Boolean(error || sugerencia));
  input.classList.toggle('invalid', Boolean(error));
  input.setAttribute('aria-invalid', error ? 'true' : 'false');
}

// Validación de formato (instantánea). Si conDominio = true, además consulta el DNS en segundo plano.
let consultaVigente = 0;
function validarCampo(id, conDominio) {
  const input = document.getElementById(id);
  if (!input) return true;
  input.dataset.tocado = '1';

  if (id === 'nombre') {
    const error = input.value.trim() ? '' : 'Escribe tu nombre.';
    pintarMensaje(id, error, null);
    return !error;
  }

  const r = diagnosticarEmail(input.value);
  pintarMensaje(id, r.error, r.sugerencia || null);
  if (!r.error && conDominio) {
    const dominio = input.value.trim().split('@')[1];
    const miConsulta = ++consultaVigente;
    verificarDominioCorreo(dominio).then(res => {
      if (miConsulta !== consultaVigente) return; // el usuario ya cambió el correo
      const errDominio = mensajeDominio(res, dominio);
      if (errDominio) pintarMensaje(id, errDominio, r.sugerencia || null);
    });
  }
  return !r.error;
}

// Validación completa del correo antes de enviar (formato + dominio). Devuelve true/false.
async function validarEmailCompleto() {
  const input = document.getElementById('email');
  if (!validarCampo('email', false)) return false;
  const dominio = input.value.trim().split('@')[1];
  const res = await verificarDominioCorreo(dominio);
  const errDominio = mensajeDominio(res, dominio);
  if (errDominio) {
    const r = diagnosticarEmail(input.value);
    pintarMensaje('email', errDominio, r.sugerencia || null);
    return false;
  }
  return true;
}

function activarValidacionEnVivo() {
  ['nombre', 'email'].forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;
    // Al salir del campo: revisar formato y (para el correo) que el dominio exista
    input.addEventListener('blur', () => { if (input.value.trim()) validarCampo(id, true); });
    // Mientras escribe: si ya mostramos un error, se actualiza y desaparece apenas queda bien
    input.addEventListener('input', () => { if (input.dataset.tocado) validarCampo(id, false); });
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
  boton.disabled = true;

  // Regla 7: verificar que el dominio del correo exista y reciba correos
  boton.innerHTML = '⌛ Verificando correo...';
  const emailOk = await validarEmailCompleto();
  if (!emailOk) {
    boton.innerHTML = textoOriginalBoton;
    boton.disabled = false;
    emailInput.focus();
    return;
  }
  boton.innerHTML = '⌛ Procesando...';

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
      // Si el servidor rechazó el correo, mostramos su explicación debajo del campo email
      if (resultado.code === 'email') {
        pintarMensaje('email', resultado.message, null);
        emailInput.focus();
        boton.innerHTML = textoOriginalBoton;
        boton.disabled = false;
        return;
      }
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
