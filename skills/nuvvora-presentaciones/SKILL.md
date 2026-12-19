---
name: nuvvora-presentaciones
description: "Arma presentaciones comerciales de Nuvvora en HTML: diapositivas a pantalla completa, con el estilo de nuvvora-page, que le muestran a un cliente cómo quedaría su tienda online, su web o su sistema con maquetas de pantallas en computadora y celular, con sus colores, su logo y sus productos. Sale un solo archivo HTML listo para mandar por link (no un PDF), generado desde una plantilla y un JSON de datos, para que después lo pueda crear el sistema de gestión de Nuvvora. Usar siempre que pidan una presentación, una propuesta visual, una 'preview', un 'mockup para mandarle al cliente', mostrarle a un prospecto cómo se vería su tienda, su web o su sistema, o 'algo más lindo que un PDF' para enviar, aunque no digan HTML ni diapositivas. No es para la demo interactiva en el canvas (nuvvora-demos) ni para el documento de diagnóstico (nuvvora-propuesta)."
---

# Presentaciones de Nuvvora

Una presentación de Nuvvora le muestra a un cliente **cómo se vería lo suyo** antes de construirlo: su tienda con sus vinos, su web con sus servicios, su panel con sus pedidos. No es un PDF con texto, sino un link que abre diapositivas a pantalla completa, con maquetas que parecen el producto terminado. La idea es que el cliente se vea a sí mismo ahí y quiera avanzar.

Todo sale de dos piezas fijas y un archivo de datos:

- `assets/plantilla.html`: diseño, animaciones, navegación y las maquetas, con el sistema visual de nuvvora-page (azul `#026eff`, Inter, tarjetas rectas, bordes finos, etiquetas en mayúsculas). **No se edita por presentación.**
- `assets/esquema.json`: el formato de los datos. Es el contrato con el sistema de gestión.
- `datos.json`: lo único que se escribe en cada presentación. Guía de campos en `references/esquema.md`; ejemplo completo en `assets/ejemplo.json` (una vinoteca con todas las diapositivas y pantallas).

`scripts/armar.py` valida los datos, mete las imágenes adentro y genera **un solo archivo HTML**, sin carpetas al lado.

## Cómo se arma

### 1. Juntar lo del cliente

Hace falta saber, como mínimo:

- **Quién es**: nombre, rubro y ciudad.
- **Qué se le propone**: tienda online, web, sistema de gestión, asistente de WhatsApp o una combinación.
- **Su marca**: logo, colores y, si tiene, tipografía. Salen de su Instagram, su web o su logo. Si no hay nada, elegí una paleta creíble para el rubro y decilo.
- **Su contenido real**: productos con precios, servicios, sucursales y cómo trabaja hoy.

Si algo falta, no frenes por eso. Completá con datos creíbles del rubro y al entregar listá qué inventaste, para que se reemplace antes de enviar. Si ya existe un mapa de proceso (`nuvvora-procesos`) o una propuesta (`nuvvora-propuesta`) de este cliente, usalos como fuente.

**Fotos**: con fotos reales la maqueta cambia mucho. Pueden ser las del cliente (Instagram o web) o generadas con una herramienta de imágenes, si la sesión tiene una. Guardalas al lado del JSON y referencialas por ruta (`fotos/malbec.jpg`). Sin foto, la plantilla dibuja una composición abstracta con el color del cliente, que se ve prolija pero genérica.

### 2. Escribir el guion

Entre 6 y 10 diapositivas. Más que eso, el cliente deja de pasar. El orden que mejor funciona:

1. **Portada** con una maqueta en `ambos` (compu y celular), así la primera impresión ya es el producto.
2. **Tres a cinco `maqueta`**, cada una con una pantalla y una idea. La pantalla se elige según lo que se propone:
   - tienda: `tienda-inicio`, después `tienda-producto` y después `tienda-carrito`;
   - web: `web-inicio`;
   - sistema: `panel` y `tabla`;
   - WhatsApp: `chat`.
   Alterná `lado` (derecha o izquierda) y `dispositivo`, para que no se vean todas iguales.
3. **Una `frase`** (opcional, fondo oscuro) con el contraste entre cómo trabaja hoy y cómo va a trabajar.
4. **`puntos`** con lo que incluye.
5. **`cierre`** con los próximos pasos y el botón de WhatsApp.

Si lo que se muestra ya existe (un caso de éxito, el sistema actual de un cliente o Nuvvora misma), usá pantallas `captura` con capturas reales en lugar de recrearlo. Si la presentación no es una propuesta a un cliente, sino para socios, inversores o un comprador, poné `presentacion.para` ("Para socios e inversores"). En ese caso, mostrá solo números que estén publicados o que te hayan dado; los que falten, pedilos.

Cómo escribir:

- **El título dice qué gana el cliente**, no qué es la pantalla: "Una ficha que vende por vos", no "Ficha de producto". Marcá una o dos palabras con `**así**`; salen en azul. Una sola marca por título.
- **Texto corto**: una bajada de hasta dos líneas y hasta tres puntos. La maqueta es la que explica.
- **Datos de la maqueta del rubro y de la zona**: nombres argentinos, precios como `$ 18.900`, fechas `18/12`, estados reales ("Por preparar", "Pago pendiente"). Nunca lorem ipsum ni "Producto 1".
- **Español rioplatense con voseo y sin emojis.** No inventes resultados ni testimonios de Nuvvora. En una maqueta de web, un testimonio de ejemplo de un cliente del cliente se puede usar, pero tiene que leerse como ejemplo.
- El precio de Nuvvora no va, salvo que lo pidan. Si lo piden, ponelo en una diapositiva `puntos` o `frase`.

### 3. Escribir `datos.json` y armar

Copiá `assets/ejemplo.json` como punto de partida y reemplazá todo. Antes de escribir pantallas, leé `references/esquema.md`: tiene los campos de cada tipo y cuántos elementos entran bien.

```bash
python3 <skill>/scripts/armar.py ruta/datos.json -o ruta/<cliente>.html
```

Si hay errores, el script los lista con su ubicación (`datos.diapositivas[3].pantalla: falta "titulo"`). Corregilos y volvé a correrlo.

### 4. Revisar antes de entregar

```bash
node <skill>/scripts/capturas.mjs ruta/<cliente>.html ruta/capturas
```

Saca una captura de cada diapositiva en compu (1440 × 900) y en celular (390 × 844) y avisa de errores. Mirá por lo menos la portada, dos maquetas y el cierre, en los dos tamaños. Fijate:

- que no haya textos cortados ni encimados;
- que las maquetas tengan datos creíbles;
- que el color del cliente se lea bien sobre su fondo;
- que ninguna diapositiva tenga demasiado texto: no hay scroll en ninguna pantalla, y si algo no entra la plantilla lo achica para que entre (con mucho texto queda chico, sobre todo en el celular).

Si Playwright no está, abrí el HTML en el navegador.

### 5. Entregar

Entregá el HTML y el `datos.json`. El JSON es el que se edita después o el que se carga en el sistema. Para mandarlo por link:

- **Link de Claude**: si la sesión tiene las herramientas de artifacts (`publish_files`), publicá el HTML como `index.html`. Queda privado hasta que el dueño lo comparte desde claude.ai. Funciona porque todo está adentro del archivo.
- **Hosting propio**: el archivo se sube tal cual a cualquier lado (el servidor de Nuvvora en CapRover, una carpeta pública, Netlify). Cómo servirlo desde el dominio y cómo lo genera el sistema de gestión: `references/integracion.md`.

Al terminar, decí qué datos son supuestos para que se revisen antes de enviar.

## El movimiento (ya viene en la plantilla)

La plantilla anima todo sola; no hay que pedirlo en los datos. Conviene saberlo para escribir pensando en eso:

- **Cambio de diapositiva**: es minimalista, con el lenguaje de líneas finas del sitio. Una línea azul fina se dibuja de lado a lado por el medio (desde la izquierda al avanzar, desde la derecha al volver) mientras el contenido se desvanece hacia arriba. Después la nueva diapositiva se abre desde esa línea, que se parte en dos y acompaña los bordes.
- **Títulos letra por letra**: cada letra gira desde abajo en 3D y se enfoca; las palabras con `**acento**` se resaltan después como con un marcador. Por eso el acento va en 1 a 3 palabras clave. En `frase`, las palabras se encienden una por una, como si se leyeran: con 12 a 25 palabras queda bien.
- **Etiquetas que se descifran**: el texto en mayúsculas arranca como letras al azar y se resuelve de izquierda a derecha.
- **Maquetas**: suben en 3D, una línea azul las "escanea" de arriba hacia abajo, un reflejo cruza la pantalla y después siguen el mouse; el celular flota. Adentro, productos, filas y tarjetas llegan en cascada, las barras crecen, las métricas cuentan desde cero y el chat muestra "escribiendo…" antes de cada respuesta.
- **Colores mitad y mitad**: el marco (barra, progreso, flechas, transición y cierre) es azul Nuvvora; el contenido (etiquetas, palabras destacadas, tildes, números y la diapositiva de frase, que va sobre el color del cliente) usa `cliente.colores.primario`. Por eso conviene cargar bien el primario del cliente.
- **Profundidad**: el número de la diapositiva va chico y tenue abajo a la derecha (solo contorno, secundario) y se mueve apenas con el mouse; todos los fondos son lisos.
- **Sin scroll**: ninguna diapositiva ni pantalla de maqueta se puede bajar, ni en el celular ni en la compu. Si el contenido no entra, se achica solo (`encajar()`); la rueda y el deslizar siempre cambian de diapositiva.
- **Vista general**: con la tecla G, Esc o el botón de la grilla, el mazo se aleja y muestra todas las diapositivas; al elegir una, se acerca hasta llenar la pantalla. Sirve para saltar a una parte en una reunión.
- Al volver a una diapositiva, todo se repite. Quien tiene activado "reducir movimiento" ve todo quieto y el cambio es directo; al imprimir sale todo visible.

`window.presentacion.ir(n)` cambia de diapositiva desde afuera (lo usa `capturas.mjs`, que saca las capturas con el movimiento apagado). Para ver las animaciones, abrí el HTML en el navegador.

## Cuándo tocar la plantilla

Casi nunca: si una presentación necesita algo distinto, primero buscá cómo resolverlo con los datos (otro tipo de pantalla, otro `fondo`, `lado`, `dispositivo`). Para una pantalla puntual que no existe, usá `"tipo": "html"` con HTML propio que reutilice las clases `m-*` de la plantilla.

Si se repite en varias presentaciones, ahí sí conviene sumar un tipo nuevo a la plantilla y al esquema, porque así lo hereda el sistema de gestión. En ese caso, actualizá juntos:

- `assets/plantilla.html`;
- `assets/esquema.json`;
- `references/esquema.md`;
- `assets/ejemplo.json`.
