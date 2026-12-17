# Cambios pendientes — La Canasta Yucateca

Lista de defectos y mejoras encontrados al revisar el sitio (`index.html`, `css/styles.css`, `img/`).
Marca cada punto con `[x]` cuando quede aplicado. Los números de línea son aproximados y pueden moverse conforme se edite el archivo.

**Prioridad:** 🔴 Alta (afecta a clientes o al negocio) · 🟠 Media (errores técnicos) · 🟡 Accesibilidad · 🔵 Textos · 🟣 Privacidad · ⚙️ Mantenimiento · 🌐 SEO

---

## ✅ Ya aplicados

- [x] **Rutas absolutas** — `/css/...` e `/img/...` cambiadas a rutas relativas para que el sitio funcione al abrirlo directamente y en GitHub Pages.
- [x] **Precio equivocado** — paquete de 40 personas, 240 tacos: decía $3,400, corregido a $4,080 (`index.html` ~L359).

---

## 🔴 Alta prioridad

- [x] **Dirección inconsistente** — actualizada a la nueva dirección: Calle 100-2 #142h entre 49d y 51a, Las Américas II (texto, enlace de Google Maps y mapa de fondo).
- [ ] **Horario inconsistente** — la promoción dice "7:30 AM - 12:30 PM" (~L103) y el footer "7:30 AM - 2:00 PM" (~L1429). *Confirmar el horario correcto.*
- [ ] **El precio no se envía por WhatsApp** — el mensaje del formulario de paquetes no incluye el precio, aunque está disponible en los atributos `data-precio-*` de cada tarjeta.
- [ ] **Guisos repetidos permitidos** — se puede elegir el mismo guiso en todos los selectores. Validar que no se repitan (o deshabilitar los ya elegidos).
- [ ] **Opciones duplicadas en los selectores** — "Chicharrón prensado" y "Pollo en mole verde" aparecen dos veces en el 1.er y 6.º selector (~L957-961 y ~L1131-1135).
- [ ] **Reglas de guisos contradictorias** — el menú dice "de 4 a 6 guisos", pero con menos de 100 tacos se exigen exactamente 4. Además el título "Elige mínimo 4 guisos" (~L951) nunca cambia porque el código busca `#titulo-guisos`, que no existe (~L1254). *Definir la regla real con el negocio.*
- [ ] **Formulario incompleto** — no pide teléfono del cliente y acepta fechas pasadas (falta `min` en el campo de fecha).
- [ ] **Botón "Cotizar evento" mal dirigido** — lleva a `#eventos` (menú de guisos) en lugar de a los paquetes (~L68).

## 🟠 Errores técnicos

- [x] **Icono roto en el botón "Ubicación"** — el CSS usa `'Font Awesome 5 Free'` pero se carga Font Awesome 6 (`styles.css` ~L241). Cambiar a `'Font Awesome 6 Free'`.
- [ ] **`data-tacos-4` no se lee como se espera** — `dataset.tacos4` es `undefined` porque un guion seguido de número no se convierte a camelCase. Funciona por casualidad gracias al cálculo de respaldo. Renombrar a `data-tacos4` o leer `dataset['tacos-4']`.
- [ ] **Listeners acumulados** — cada clic en "Solicitar paquete" agrega otro `change` al selector de tacos (~L1228). Registrar el listener una sola vez.
- [ ] **Script de scroll frágil** — bloquea `overflow` del body y corrige la posición con `setTimeout`. Reemplazar por `html { scroll-behavior: smooth; }` (ya existe `scroll-margin-top`).
- [ ] **Menú desbordado en celular** — la barra mide 80px fijos, pero en pantallas pequeñas su contenido se apila y no cabe.
- [ ] **El mapa atrapa el scroll en celular** — el iframe del fondo del hero recibe los gestos táctiles.
- [ ] **Modal del formulario** — no se cierra con Esc, la página de atrás sigue haciendo scroll y no se limpian los datos del paquete anterior.
- [ ] **Año del copyright fijo** — el año del copyright está escrito como "2025"; calcularlo con JavaScript.

## 🟡 Accesibilidad

- [ ] **Contraste bajo** — rosa `#ffb9b8` con texto blanco y precios rosas sobre blanco (≈1.7:1; mínimo recomendado 4.5:1). Oscurecer el tono.
- [ ] **Iconos de redes sin `aria-label`** — en el menú y en el footer.
- [ ] **Promociones no accesibles con teclado** — son `div` con `onclick`; cambiarlas a `<button>`.
- [ ] **Etiquetas del formulario sin vincular** — agregar `for`/`id` a cada `label` e `input`.
- [ ] **Logo con `href="javascript:void(0)"`** (~L14) — cambiar a `href="#"`.

## 🔵 Ortografía y textos

- [x] "Conocenos" → "Conócenos" (~L207)
- [x] "menu" → "menú" (~L134)
- [x] "Sabado" → "Sábado" (~L1429)
- [x] "Pa' tu reunion" → "Pa' tu reunión" (~L443, ~L615)
- [x] "Alado de Lotus" → "A un lado de Lotus" (~L116)
- [x] Agregar "¡" en "¡Conoce nuestras promociones!" y "¡Elige un paquete para tu evento!"
- [x] Coma suelta en la lista de lo que incluyen los paquetes: "Cebolla con limón, , Salsa…" (~L198)
- [x] Frase de bienvenida sin punto: "…de Yucatán. Tenemos…" (~L65)
- [ ] Badges de paquetes repetidos sin orden (p. ej. el de 60 personas dice "Pa' que pruebes", igual que el de 10)

## 🟣 Privacidad

- [ ] **Datos personales expuestos** — correo personal del dueño (~L1410) y nombre, correo y teléfono del desarrollador (~L1465) en texto plano. Sustituir por un enlace a WhatsApp o un correo del negocio.
- [ ] **Enlaces legales vacíos** — "Términos de servicio" y "Política de privacidad" apuntan a `#` (~L1456). Crear las páginas o quitar los enlaces.

## ⚙️ Mantenimiento y rendimiento

- [ ] **HTML duplicado** — las 18 tarjetas de paquetes y las 6 listas de ~30 guisos están escritas a mano (≈70 KB). Generarlas con JavaScript desde un solo arreglo de datos.
- [ ] **CSS repetido** — `.cta-button`, `.formulario-evento`, `.guiso-select` y `.map-iframe` se definen 2 o 3 veces con valores distintos. Unificar.
- [ ] **CSS sin usar** — `.promo-image`, `.radio-group`, `.radio-option`, `.promo-container`, `.guisos-grid[data-columnas]`.
- [ ] **Clase con errata** — `.desarroador` en CSS (~L1071) no coincide con `desarrolador` en HTML; el estilo nunca se aplica. Corregir ambas a `desarrollador`.
- [ ] **JavaScript en medio del HTML** — mover los dos bloques `<script>` a `js/main.js`.
- [ ] **Imágenes pesadas** — p. ej. `gallery4.jpg` 225 KB. Convertir a WebP/AVIF, agregar `loading="lazy"`, `width` y `height`.
- [ ] **Imágenes sin usar** — `img/img1.jpg` y `img/IMG-20230419-WA0026_...avif`.
- [ ] **Font Awesome completo (~100 KB) para 6 iconos** — sustituir por SVG en línea.

## 🌐 SEO y presentación

- [ ] Agregar `<meta name="description">`.
- [ ] Agregar etiquetas Open Graph (vista previa al compartir en WhatsApp/Facebook).
- [ ] Agregar favicon.
- [ ] Agregar datos estructurados `LocalBusiness` (JSON-LD) para búsquedas locales en Mérida.
- [ ] Agregar en el menú enlaces a "Charolas" y "Paquetes con servicio".
