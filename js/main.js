/* ==========================================================================
   La Canasta Yucateca — lógica del sitio
   ========================================================================== */

/* --------------------------------------------------------------------------
   DATOS DEL NEGOCIO
   Para cambiar el menú, los paquetes o los precios, edita solo esta sección.
   -------------------------------------------------------------------------- */

// Número de WhatsApp del negocio (con código de país, sin espacios ni "+")
const WHATSAPP = '529992787091';

// Guisos del menú, en el orden en que se muestran
const GUISOS = [
    'Chicharrón prensado',
    'Frijoles con queso y longaniza',
    'Pollo en mole verde',
    'Tinga de pollo',
    'Papa con tocino',
    'Carne molida',
    'Milanesa al adobo',
    'Milanesa a la yucateca',
    'Papa con longaniza',
    'Pollo en mole poblano',
    'Pollo en rajas poblanas',
    'Papa con chuleta ahumada',
    'Chicharrón en salsa verde',
    'Huevo con longaniza',
    'Milanesa al ajo',
    'Puntas de filete a las finas hierbas',
    'Frijoles con queso',
    'Pollo en mole almendrado',
    'Pollo a la leña',
    'Papa con queso y mantequilla',
    'Chicharrón en salsa roja',
    'Milanesa a la leña'
];

const GUISOS_VEGETARIANOS = [
    'Brócoli con queso y mantequilla',
    'Calabaza italiana con queso y mantequilla',
    'Champiñones con queso y mantequilla',
    'Frijol',
    'Coliflor con queso y mantequilla',
    'Rajas con crema',
    'Papa'
];

// Opciones de tacos por persona. Regla del negocio: se eligen tantos
// guisos como tacos por persona (4 tacos = 4 guisos, 5 = 5, 6 = 6).
const TACOS_POR_PERSONA = [4, 5, 6];

// Secciones de paquetes. El precio de cada opción es: tacos × precioPorTaco
const SECCIONES_PAQUETES = [
    {
        id: 'paquetes',                     // id de la <section> en index.html
        tipo: 'Charola para llevar',        // aparece en el mensaje de WhatsApp
        precioPorTaco: 17,
        personas: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
    },
    {
        id: 'paquetes-servicio',
        tipo: 'Paquete con servicio incluido',
        precioPorTaco: 19,
        personas: [20, 30, 40, 50, 60, 70, 80, 90, 100, 150]
    }
];

// Etiqueta de cada paquete según el número de personas
function etiquetaPaquete(personas) {
    if (personas <= 20) return "Pa' que pruebes";
    if (personas <= 40) return "Pa' tu reunión";
    if (personas <= 60) return "Pa' que convivas";
    if (personas <= 80) return "Pa' que festejes";
    return "Pa' que te enfiestes";
}


/* --------------------------------------------------------------------------
   UTILIDADES
   -------------------------------------------------------------------------- */

// Formatea un número como "$1,700" (sin decimales)
function formatearMonto(monto) {
    return `$${monto.toLocaleString('es-MX')}`;
}

// Formatea un precio como "$1,700 MXN"
function formatearPrecio(precio) {
    return `${formatearMonto(precio)} MXN`;
}

// Fecha de hoy en formato AAAA-MM-DD según la hora local
// (toISOString() usa UTC y en Mérida daría el día siguiente después de las 6 PM)
function fechaDeHoy() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return `${hoy.getFullYear()}-${mes}-${dia}`;
}

// Divide una lista en N columnas lo más parejas posible
function dividirEnColumnas(lista, columnas) {
    const porColumna = Math.ceil(lista.length / columnas);
    const resultado = [];
    for (let i = 0; i < lista.length; i += porColumna) {
        resultado.push(lista.slice(i, i + porColumna));
    }
    return resultado;
}

// Abre WhatsApp con un mensaje
function abrirWhatsApp(mensaje) {
    const enlace = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    window.open(enlace, '_blank');
}


/* --------------------------------------------------------------------------
   GENERAR EL CONTENIDO A PARTIR DE LOS DATOS
   -------------------------------------------------------------------------- */

// Menú de guisos de la sección "Eventos" (3 columnas + vegetarianos en 2)
function generarMenuGuisos() {
    const menu = document.getElementById('menu-guisos');
    if (menu) {
        menu.innerHTML = dividirEnColumnas(GUISOS, 3).map(columna => `
            <div class="columna">
                <ul class="lista-guisos">
                    ${columna.map(guiso => `<li>${guiso}</li>`).join('')}
                </ul>
            </div>`).join('');
    }

    const vegetarianos = document.getElementById('menu-vegetarianos');
    if (vegetarianos) {
        vegetarianos.innerHTML = dividirEnColumnas(GUISOS_VEGETARIANOS, 2).map(columna => `
            <ul class="lista-vegetariana">
                ${columna.map(guiso => `<li>${guiso}</li>`).join('')}
            </ul>`).join('');
    }
}

// Tarjetas de paquetes de cada sección
function generarPaquetes() {
    SECCIONES_PAQUETES.forEach(seccion => {
        const contenedor = document.querySelector(`#${seccion.id} .grid-paquetes`);
        if (!contenedor) return;

        seccion.personas.forEach(personas => {
            // Opciones de 4, 5 y 6 tacos por persona con su precio
            const opciones = TACOS_POR_PERSONA.map(porPersona => {
                const tacos = personas * porPersona;
                return { porPersona, tacos, precio: tacos * seccion.precioPorTaco };
            });

            const tarjeta = document.createElement('div');
            tarjeta.className = 'paquete-card';
            tarjeta.innerHTML = `
                <div class="cabecera-paquete">
                    <h3>${personas} personas</h3>
                    <span class="badge">${etiquetaPaquete(personas)}</span>
                </div>
                <div class="especificaciones">
                    ${opciones.map(opcion => `
                        <div class="item-especificacion">
                            <div class="cantidad">${opcion.tacos} tacos</div>
                            <div class="precio">${formatearMonto(opcion.precio)}</div>
                            <div class="por-persona">${opcion.porPersona} por persona</div>
                        </div>`).join('')}
                </div>
                <button type="button" class="cta-button small">Solicitar paquete</button>`;

            tarjeta.querySelector('button').addEventListener('click', (e) => {
                abrirFormularioPaquete({ tipo: seccion.tipo, personas, opciones }, e.currentTarget);
            });

            contenedor.appendChild(tarjeta);
        });
    });
}

// Indicadores de que hay más paquetes a la derecha: flechas ‹ ›,
// desvanecido en el borde y la pista "Desliza para ver más" (celular)
function configurarCarruseles() {
    const chevron = (puntos) =>
        `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polyline points="${puntos}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

    document.querySelectorAll('.grid-paquetes').forEach(grid => {
        const carrusel = document.createElement('div');
        carrusel.className = 'carrusel';
        grid.parentNode.insertBefore(carrusel, grid);

        const pista = document.createElement('p');
        pista.className = 'carrusel-pista';
        pista.setAttribute('aria-hidden', 'true');
        pista.innerHTML = `Desliza para ver más opciones ${chevron('9 6 15 12 9 18')}`;

        const crearFlecha = (clase, etiqueta, puntos) => {
            const boton = document.createElement('button');
            boton.type = 'button';
            boton.className = `carrusel-flecha ${clase}`;
            boton.setAttribute('aria-label', etiqueta);
            boton.innerHTML = chevron(puntos);
            return boton;
        };
        const anterior = crearFlecha('anterior', 'Ver paquetes anteriores', '15 6 9 12 15 18');
        const siguiente = crearFlecha('siguiente', 'Ver más paquetes', '9 6 15 12 9 18');

        carrusel.append(pista, anterior, grid, siguiente);

        // Avanzar o retroceder una tarjeta
        const paso = () => {
            const tarjeta = grid.querySelector('.paquete-card');
            const separacion = parseFloat(getComputedStyle(grid).columnGap) || 0;
            return tarjeta ? tarjeta.offsetWidth + separacion : grid.clientWidth;
        };
        anterior.addEventListener('click', () => grid.scrollBy({ left: -paso(), behavior: 'smooth' }));
        siguiente.addEventListener('click', () => grid.scrollBy({ left: paso(), behavior: 'smooth' }));

        // Mostrar cada indicador solo si hay más tarjetas en esa dirección
        const actualizar = () => {
            const maximo = grid.scrollWidth - grid.clientWidth;
            carrusel.classList.toggle('hay-anteriores', grid.scrollLeft > 5);
            carrusel.classList.toggle('hay-siguientes', grid.scrollLeft < maximo - 5);
        };
        grid.addEventListener('scroll', actualizar, { passive: true });
        window.addEventListener('resize', actualizar);
        actualizar();
    });
}

// Selectores de guisos del formulario (6, el máximo posible)
function generarSelectoresGuisos() {
    const contenedor = document.getElementById('selectores-guisos');
    if (!contenedor) return;

    const opciones = [...GUISOS, ...GUISOS_VEGETARIANOS]
        .map(guiso => `<option>${guiso}</option>`)
        .join('');
    const maximo = Math.max(...TACOS_POR_PERSONA);

    let html = '';
    for (let i = 1; i <= maximo; i++) {
        html += `
            <div class="guiso-option">
                <select class="guiso-select" aria-label="Guiso ${i}" required>
                    <option value="">Seleccionar guiso</option>
                    ${opciones}
                </select>
            </div>`;
    }
    contenedor.innerHTML = html;

    contenedor.querySelectorAll('.guiso-select').forEach(select => {
        select.addEventListener('change', bloquearGuisosRepetidos);
    });
}


/* --------------------------------------------------------------------------
   FORMULARIO DE PAQUETES
   -------------------------------------------------------------------------- */

let botonQueAbrioFormulario = null;

// Abre el formulario con los datos del paquete elegido
function abrirFormularioPaquete(paquete, boton) {
    const overlay = document.getElementById('formOverlay');
    const formulario = document.getElementById('solicitudEvento');
    if (!overlay || !formulario) return;

    // Limpiar los datos que haya dejado otro paquete
    formulario.reset();
    formulario.dataset.tipoPaquete = paquete.tipo;

    // No permitir fechas pasadas (se actualiza cada vez que se abre)
    const fechaInput = formulario.querySelector('input[name="fecha"]');
    if (fechaInput) {
        fechaInput.min = fechaDeHoy();
    }

    const personasInput = formulario.querySelector('input[name="personas"]');
    if (personasInput) {
        personasInput.value = paquete.personas;
    }

    // Opciones de tacos con su precio; se preselecciona la de 5 por persona
    const tacosSelect = formulario.querySelector('.tacos-select');
    if (tacosSelect) {
        tacosSelect.innerHTML = '<option value="">Seleccione cantidad...</option>' +
            paquete.opciones.map(opcion => `
                <option value="${opcion.tacos}" data-precio="${opcion.precio}" data-por-persona="${opcion.porPersona}">
                    ${opcion.tacos} tacos (${opcion.porPersona} por persona) — ${formatearPrecio(opcion.precio)}
                </option>`).join('');
        const preseleccion = paquete.opciones.find(opcion => opcion.porPersona === 5);
        if (preseleccion) {
            tacosSelect.value = String(preseleccion.tacos);
        }
    }
    updateGuisosDisponibles();

    // Mostrar
    botonQueAbrioFormulario = boton || null;
    overlay.style.display = 'block';
    document.body.classList.add('sin-scroll');

    // Empezar desde arriba y mover el foco a la ventana del formulario
    // (no al primer campo, para no abrir el teclado del celular de golpe)
    const ventana = overlay.querySelector('.formulario-evento');
    if (ventana) {
        ventana.scrollTop = 0;
        ventana.focus();
    }
}

function cerrarFormulario() {
    const overlay = document.getElementById('formOverlay');
    if (!overlay || overlay.style.display !== 'block') return;

    overlay.style.display = 'none';
    document.body.classList.remove('sin-scroll');

    // Regresar el foco al botón "Solicitar paquete" que lo abrió
    if (botonQueAbrioFormulario) {
        botonQueAbrioFormulario.focus();
        botonQueAbrioFormulario = null;
    }
}

// Número de guisos que corresponde a la opción de tacos elegida
// (0 si todavía no se ha elegido la cantidad de tacos)
function guisosRequeridos() {
    const tacosSelect = document.querySelector('.tacos-select');
    if (!tacosSelect || !tacosSelect.value) return 0;
    const opcion = tacosSelect.options[tacosSelect.selectedIndex];
    return parseInt(opcion.dataset.porPersona) || 0;
}

// Muestra solo los selectores de guisos que corresponden al paquete
function updateGuisosDisponibles() {
    const numGuisos = guisosRequeridos();

    const tituloGuisos = document.getElementById('titulo-guisos');
    if (tituloGuisos) {
        tituloGuisos.textContent = numGuisos
            ? `Elige ${numGuisos} guisos`
            : 'Primero elige la cantidad de tacos';
    }

    document.querySelectorAll('.guiso-option').forEach((opcion, indice) => {
        const select = opcion.querySelector('select');
        const visible = indice < numGuisos;

        opcion.classList.toggle('oculto', !visible);
        if (select) {
            // Todos los selectores visibles son obligatorios; los ocultos se limpian
            select.required = visible;
            if (!visible) {
                select.value = '';
            }
        }
    });

    // Los selectores ocultos se limpiaron: liberar sus guisos en los demás
    bloquearGuisosRepetidos();
}

// Deshabilita en cada selector los guisos que ya se eligieron en otro,
// para que no se pueda escoger el mismo guiso dos veces
function bloquearGuisosRepetidos() {
    const selects = Array.from(document.querySelectorAll('.guiso-select'));
    selects.forEach(select => {
        const elegidosEnOtros = selects
            .filter(otro => otro !== select && otro.value)
            .map(otro => otro.value);
        Array.from(select.options).forEach(opcion => {
            if (opcion.value) {
                opcion.disabled = elegidosEnOtros.includes(opcion.value);
            }
        });
    });
}

// Guisos elegidos en los selectores visibles
function guisosElegidos() {
    return Array.from(document.querySelectorAll('.guiso-option:not(.oculto) .guiso-select'))
        .map(select => select.value.trim())
        .filter(valor => valor !== '');
}

// Valida el formulario y envía la solicitud por WhatsApp
function enviarSolicitud(e) {
    e.preventDefault();
    const formulario = e.currentTarget;
    const formData = new FormData(formulario);

    // Teléfono: 10 dígitos (se ignoran espacios, guiones y paréntesis)
    const telefono = (formData.get('telefono') || '').replace(/\D/g, '');
    if (telefono.length !== 10) {
        alert('Escribe un teléfono de 10 dígitos');
        return;
    }

    // Fecha: no anterior a hoy (respaldo del "min" del campo de fecha;
    // las fechas AAAA-MM-DD se pueden comparar como texto)
    const fecha = formData.get('fecha') || '';
    if (fecha < fechaDeHoy()) {
        alert('La fecha del evento no puede ser anterior a hoy');
        return;
    }

    // Guisos: sin repetir y exactamente uno por cada taco por persona
    const guisos = guisosElegidos();
    if (new Set(guisos).size !== guisos.length) {
        alert('No puedes elegir el mismo guiso más de una vez');
        return;
    }
    const numGuisos = guisosRequeridos();
    if (!numGuisos) {
        alert('Elige la cantidad de tacos');
        return;
    }
    if (guisos.length !== numGuisos) {
        alert(`Debes seleccionar ${numGuisos} guisos`);
        return;
    }

    // Precio de la opción de tacos elegida
    const tacosSelect = formulario.querySelector('.tacos-select');
    const opcionTacos = tacosSelect.options[tacosSelect.selectedIndex];
    const precio = parseInt(opcionTacos.dataset.precio) || 0;

    const tipoPaquete = formulario.dataset.tipoPaquete || 'Tipo de paquete no especificado';
    const nombre = (formData.get('nombre') || '').toUpperCase();
    const mensaje =
        `*${tipoPaquete.toUpperCase()}*\n\n` +
        `👤 *Solicitante:* ${nombre}\n` +
        `📞 *Teléfono:* ${telefono.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3')}\n` +
        `🗓 *Fecha:* ${fecha}\n` +
        `⏰ *Hora:* ${formData.get('hora') || ''}\n` +
        `📍 *Lugar:* ${formData.get('lugar') || ''}\n` +
        `👥 *Personas:* ${parseInt(formData.get('personas')) || 0}\n` +
        `🌮 *Tacos:* ${parseInt(formData.get('tacos')) || 0}\n` +
        (precio ? `💰 *Precio:* ${formatearPrecio(precio)}\n` : '') +
        `🍴 *Guisos (${guisos.length}):*\n` +
        guisos.map(guiso => `➡️ ${guiso}`).join('\n');

    abrirWhatsApp(mensaje);
    cerrarFormulario();
}

function configurarFormulario() {
    const formulario = document.getElementById('solicitudEvento');
    if (formulario) {
        formulario.addEventListener('submit', enviarSolicitud);
    }

    // Al cambiar la cantidad de tacos, cambia el número de guisos
    const tacosSelect = document.querySelector('.tacos-select');
    if (tacosSelect) {
        tacosSelect.addEventListener('change', updateGuisosDisponibles);
    }

    // Cerrar con "← Volver"
    const volver = document.querySelector('.volver-link');
    if (volver) {
        volver.addEventListener('click', (e) => {
            e.preventDefault();
            cerrarFormulario();
        });
    }

    // Cerrar al tocar fuera del formulario (en el fondo oscuro)
    const overlay = document.getElementById('formOverlay');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                cerrarFormulario();
            }
        });
    }

    // Cerrar con la tecla Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            cerrarFormulario();
        }
    });
}


/* --------------------------------------------------------------------------
   PROMOCIONES
   -------------------------------------------------------------------------- */

// Los botones de promoción llevan data-pedido y data-precio en index.html
function configurarPromociones() {
    document.querySelectorAll('.combo-option[data-pedido]').forEach(boton => {
        boton.addEventListener('click', () => {
            const pedido = boton.dataset.pedido;
            const precio = parseInt(boton.dataset.precio) || 0;
            abrirWhatsApp(
                `¡Hola! Quiero pedir la promoción:\n\n*${pedido}*\n` +
                `Precio: ${formatearPrecio(precio)}\n\n¿Podrían ayudarme con mi pedido?`
            );
        });
    });
}


/* --------------------------------------------------------------------------
   MENÚ DESPLEGABLE EN CELULAR (botón ☰)
   -------------------------------------------------------------------------- */

function configurarMenu() {
    const nav = document.querySelector('.main-nav');
    const boton = document.querySelector('.menu-toggle');
    if (!nav || !boton) return;

    const icono = boton.querySelector('use');

    const cambiarMenu = (abrir) => {
        nav.classList.toggle('menu-abierto', abrir);
        boton.setAttribute('aria-expanded', abrir);
        boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
        if (icono) {
            icono.setAttribute('href', abrir ? '#icono-cerrar' : '#icono-menu');
        }
    };

    boton.addEventListener('click', () => {
        cambiarMenu(!nav.classList.contains('menu-abierto'));
    });

    // Cerrar al elegir una sección o una red social
    nav.querySelectorAll('.nav-right a').forEach(enlace => {
        enlace.addEventListener('click', () => cambiarMenu(false));
    });

    // Cerrar con la tecla Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('menu-abierto')) {
            cambiarMenu(false);
            boton.focus();
        }
    });
}


/* --------------------------------------------------------------------------
   INICIO
   -------------------------------------------------------------------------- */

generarMenuGuisos();
generarPaquetes();
configurarCarruseles();
generarSelectoresGuisos();
configurarFormulario();
configurarPromociones();
configurarMenu();

// Año actual en el copyright del footer
const anioActual = document.getElementById('anio-actual');
if (anioActual) {
    anioActual.textContent = new Date().getFullYear();
}
