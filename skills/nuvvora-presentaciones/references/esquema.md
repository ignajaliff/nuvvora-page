# Datos de una presentación

Guía de campos de `datos.json`. El formato exacto, para validar, está en `assets/esquema.json`. Un ejemplo con todo está en `assets/ejemplo.json`. Los campos con `?` son opcionales.

Índice: [Estructura](#estructura) · [Cliente](#cliente) · [Presentación](#presentación) · [Diapositivas](#diapositivas) · [Pantallas](#pantallas) · [Imágenes](#imágenes)

## Estructura

```json
{ "cliente": { ... }, "presentacion": { ... }, "diapositivas": [ ... ] }
```

En cualquier texto de diapositiva (no de pantalla), `**palabra**` sale en el color de acento y `\n` corta la línea.

## Cliente

Define cómo se ven las maquetas. La presentación en sí siempre lleva el estilo de Nuvvora.

| Campo | Qué es |
| --- | --- |
| `nombre` | Nombre comercial. Aparece en la barra, en la portada y en las maquetas cuando no hay logo. |
| `rubro?` | "vinoteca con venta online", "estudio contable". Se usa en la descripción del link. |
| `logo?` | Ruta a PNG/SVG/JPG (mejor PNG con fondo transparente, horizontal). `null` usa el nombre en texto. |
| `dominio?` | Lo que se ve en la barra del navegador de la maqueta (`losalamosvinos.com.ar`). |
| `redes?` | Lista corta para el pie de la web ("@losalamosvinos", "Chacras de Coria, Mendoza"). |
| `tipografia?` | Familia de Google Fonts para el texto de las maquetas ("DM Sans"). Por defecto, Inter. |
| `tipografia_titulos?` | Familia para los títulos de las maquetas ("Fraunces", "Playfair Display"). Una serif le da otro carácter a tiendas de vino, moda o gastronomía. |
| `radio?` | Redondeo de botones y tarjetas de la maqueta, de 0 a 24. Las marcas sobrias van con 0 a 6 y las amigables con 10 a 16. |
| `colores?` | `primario` (botones, acentos), `fondo` (fondo de las pantallas), `texto`. Opcionales: `tinte` (fondos suaves; si falta se calcula) y `sobre_primario` (texto sobre botones; si falta se elige blanco o negro). Todos en `#rrggbb`. |

Para los colores, el `primario` es el del logo o la marca. El `fondo` casi nunca es blanco puro: un blanco cálido (`#fbf8f5`) o frío (`#f8fafc`) según la marca se ve más terminado. El `texto` es un casi negro teñido del primario.

## Presentación

| Campo | Qué es |
| --- | --- |
| `titulo` | Nombre corto ("Tu vinoteca online"). Va en la pestaña y en la vista previa del link. |
| `descripcion?` | Una oración para la vista previa del link en WhatsApp. |
| `fecha?` | `18/12/2026`. Se ve en la portada. |
| `para?` | Reemplaza "Propuesta para {cliente}" en la barra y la portada cuando la presentación no es una propuesta a un cliente: "Para socios e inversores", "Para el equipo de ventas". |
| `contacto?` | `nombre`, `whatsapp` (solo números con código de país: `5492615754512`), `email?`, `mensaje?` (texto precargado del WhatsApp del cierre). |

## Diapositivas

Todas aceptan `fondo?`: `claro`, `alterno` (gris muy claro), `oscuro`, `marca` (azul Nuvvora) o `cliente` (el color `primario` del cliente). Cada tipo tiene su fondo por defecto, que suele ser el correcto. Todos los fondos son lisos.

Los colores van mitad y mitad: el marco de la presentación (barra, progreso, flechas, transición y la diapositiva de cierre) es azul Nuvvora, y el contenido (etiquetas, palabras destacadas, tildes, números y la diapositiva de frase) usa el `primario` del cliente. Si el primario es muy claro para leerse sobre blanco, la plantilla lo oscurece sola para el texto. Sin `colores.primario`, todo queda en azul Nuvvora.

### `portada`
`titulo`, `etiqueta?` (por defecto "Propuesta para {cliente}"), `subtitulo?`, `maqueta?`, `mostrar_logo_cliente?`.
- `maqueta` lleva los mismos campos que una diapositiva `maqueta` (`dispositivo`, `pantalla`, etc.). Con maqueta, el título va a la izquierda y el producto a la derecha. Sin maqueta, el título va solo, grande, sobre fondo liso.
- Título de hasta unas 8 palabras.

### `maqueta`
Una pantalla del producto con su explicación al lado. Es la diapositiva principal.
- `titulo`, `etiqueta?`, `texto?` (hasta dos líneas), `puntos?` (hasta 3 o 4, de una línea).
- `pantalla`: qué se dibuja (ver [Pantallas](#pantallas)).
- `dispositivo?`:
  - `escritorio` (por defecto): ventana de navegador;
  - `celular` (por defecto para `chat`);
  - `ambos`: compu con el celular encima. La versión de celular es la misma pantalla adaptada, o la de `pantalla_celular?` si se pasa otra.
- `lado?`: dónde va la maqueta.
  - `derecha` (por defecto) o `izquierda`: el texto va al costado.
  - `centro`: el título va arriba centrado y la maqueta abajo. Queda bien con `ambos` y con tablas anchas.
- `url?`: dirección que se ve en la barra del navegador. Por defecto es `dominio` más una ruta según el tipo.
- `recorrer?`: `true` hace que la pantalla baje sola, despacio, al llegar a la diapositiva y que después vuelva arriba. Sirve para tiendas y webs largas. Se corta si la persona toca la maqueta.

### `puntos`
`titulo`, `items` (de 2 a 6, cada uno con `titulo` y `texto?`), `etiqueta?`, `texto?`. Va bien para "Qué incluye" o "Cómo trabajamos". Cuatro ítems se ven en una fila en pantallas anchas.

### `frase`
Una sola idea fuerte, centrada, sobre el color del cliente (u oscuro si no hay `colores.primario`). `titulo`, `etiqueta?`, `texto?`. Va bien para el contraste "hoy / con el sistema" o para separar dos partes. Usá una por presentación como mucho.

### `cierre`
`titulo`, `texto?`, `pasos?` (de 2 a 4 próximos pasos), `boton?` (texto del botón de WhatsApp, por defecto "Hablemos por WhatsApp"), `etiqueta?`. Va sobre fondo azul. El botón usa `presentacion.contacto`. Si falta `whatsapp`, el botón no aparece.

## Pantallas

Todas usan los colores, la letra y el logo del `cliente`. Se dibujan a tamaño real (1280 px en compu, 390 px en celular) y se acomodan solas a cada formato. Los textos van tal cual, sin `**`.

### `tienda-inicio`
- `banner`: `titulo`, `etiqueta?`, `texto?`, `boton?`, `imagen?`. Con imagen, el texto va sobre la foto oscurecida; sin imagen, va en dos columnas.
- `productos`: 4 u 8 quedan parejos. Cada producto lleva `nombre`, `precio`, `detalle?`, `precio_anterior?`, `cuotas?`, `etiqueta?` ("15% OFF") e `imagen?`.
- Opcionales:
  - `aviso` (franja superior);
  - `menu` (de 4 a 6);
  - `carrito` (número en el ícono);
  - `categorias` (de 4 a 7);
  - `productos_titulo`;
  - `beneficios` (3: envío, cuotas, compra protegida).

### `tienda-producto`
- `producto`: `nombre`, `precio`, `marca?`, `precio_anterior?`, `cuotas?`, `descripcion?` (2 o 3 líneas), `imagen?`, `imagenes?` (hasta 4), `variantes?` (`[{nombre, opciones}]`), `boton?` y `envio?`.
- Opcionales: `migas` (["Tintos", "Malbec"]), `relacionados` (hasta 4 productos), `relacionados_titulo`, `menu` y `carrito`.

### `tienda-carrito`
- `items` (cada uno con `nombre`, `precio`, `detalle?`, `cantidad?` e `imagen?`) y `total`.
- Opcionales:
  - `resumen` (pares `["Envío", "Gratis"]`);
  - `pagos` ("Mercado Pago", "Transferencia");
  - `boton`;
  - `nota` ("Pago seguro con Mercado Pago");
  - `titulo` y `menu`.

### `web-inicio`
Web institucional o de servicios (estudio, clínica, gimnasio, constructora).
- `hero`: `titulo`, `etiqueta?`, `texto?`, `boton?`, `boton2?` e `imagen?`.
- Opcionales:
  - `menu` y `boton` (botón de la cabecera, como "Reservar turno");
  - `servicios` (`{titulo, items:[{titulo, texto, precio?}]}`, 3 o 6 ítems);
  - `testimonio` (`{texto, autor}`);
  - `contacto` (`{titulo, texto, boton}`), franja con el color del cliente.

### `panel`
Inicio de un sistema de gestión.
- `titulo` (un saludo: "Buen día, Martina") y `metrica` (`{nombre, valor, detalle?}`): el número protagonista. Si el `detalle` empieza con "-" sale en rojo; si no, en verde.
- Opcionales:
  - `subtitulo` (fecha y contexto: "Jueves 18/12 · 9 pedidos para preparar hoy");
  - `menu` y `activo` (índice del menú marcado, 0 por defecto);
  - `usuario`, `periodo` ("12 al 18 dic") y `accion` (botón: "Cargar venta");
  - `metricas` (hasta 3 chicas, debajo de la principal);
  - `grafico` (`{titulo, valores[], etiquetas[], destacar?, valor_destacado?, total?}`): barras en gris con la destacada en el color del cliente, de 6 a 12 valores;
  - `lista` (`{titulo, items:[{texto, detalle?, estado?}]}`): pendientes con estado, de 3 a 4.

El icono de cada ítem del menú se elige solo por el nombre (Pedidos, Productos, Clientes, Turnos, Caja, Reportes, etc.). En celular, el menú pasa a una barra inferior con los primeros 4.

### `tabla`
Listado de un sistema: pedidos, turnos, clientes.
- `titulo`, `columnas` y `filas` (de 5 a 8 filas).
- La columna que se llama "Estado" sale como etiqueta de color según la palabra:
  - verde: Pagado, Entregado, Confirmado, Activo;
  - amarillo: Pendiente, Por preparar, En proceso;
  - rojo: Cancelado, Vencido, Atrasado, Sin stock;
  - celeste: Nuevo.
- Las columnas "Total", "Monto", "Precio", "Importe" o "Saldo" se alinean a la derecha.
- Opcionales:
  - `filtros` (píldoras, la primera marcada);
  - `buscar` (texto del buscador, o `false` para ocultarlo);
  - `destacar` (índice de fila resaltada);
  - los mismos `menu`, `activo`, `usuario`, `subtitulo`, `periodo` y `accion` del panel.
- En celular, cada fila pasa a ser una tarjeta.

### `chat`
Conversación de WhatsApp con respuestas automáticas. Va en `celular`.
- `mensajes` (de 4 a 7, cada uno con `de` y `texto`). `de` puede ser:
  - `cliente`: a la izquierda;
  - `negocio`: persona, a la derecha;
  - `bot`: a la derecha, con la marca "Respuesta automática".
- Cada mensaje acepta `hora?`.
- Opcionales: `contacto` (nombre arriba), `estado` ("Responde al instante"), `dia` ("Hoy") y `etiqueta_bot`.

### `captura`
Una captura real de un sitio o sistema que ya existe: `{ "tipo": "captura", "imagen": "capturas/home.jpg", "alt?": "..." }`.
- Sirve para casos de éxito, para mostrar el sistema actual de un cliente o para presentar a Nuvvora misma.
- La imagen ocupa el ancho de la maqueta: sacala a 1280 px de ancho para `escritorio` y a 390 px (o 780 px en alta definición) para `celular`.
- Si la imagen es más alta que la pantalla, con `recorrer: true` baja sola.
- Conviene JPG de calidad 80 y cortarla a lo que interesa (unos 4000 px de alto como mucho), así el archivo no pesa de más.

### `html`
Salida de emergencia para una pantalla que no existe: `{ "tipo": "html", "html": "<div class=\"m-seccion\">...</div>" }`.
- Tiene a mano las clases de la plantilla: `m-cab`, `m-seccion`, `m-btn`, `m-chip`, `m-caja`, `m-estado ok|esp|mal`, `m-tabla`, `m-grilla`, `m-prod`.
- Tiene a mano las variables `--c-pri`, `--c-fondo`, `--c-texto`, `--c-tinte`, `--c-linea` y `--c-suave-texto`.
- Sin scripts. Si se repite, conviene sumar un tipo propio a la plantilla.

## Imágenes

`logo`, `imagen` e `imagenes` aceptan:

- **Una ruta local** relativa al JSON (`fotos/malbec.jpg`). `armar.py` la mete adentro del HTML. Es lo recomendado.
- **Un data URI** (`data:image/png;base64,...`).
- **Un link `https://`**: solo carga si la presentación se sirve fuera de Claude. En el visor de Claude se bloquea, y el script avisa.

Formatos: PNG, JPG, WEBP, GIF o SVG (no AVIF ni HEIC). Conviene achicarlas antes: unos 1200 px de lado y menos de 400 KB cada una. Una presentación liviana abre rápido en el celular del cliente.
