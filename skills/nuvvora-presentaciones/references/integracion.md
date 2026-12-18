# Publicar y conectar con el sistema de gestión

## Cómo está pensado

```
datos.json  ──►  plantilla.html (con __DATOS__)  ──►  presentacion.html (un solo archivo)
   ▲                                                      │
   └── lo carga el sistema o lo escribe Claude            └── se sube o se sirve y se manda el link
```

La plantilla no se toca por cliente. Generar una presentación es reemplazar cuatro marcas en el texto de `plantilla.html`:

| Marca | Con qué se reemplaza |
| --- | --- |
| `__DATOS__` | El JSON de la presentación, con cada `</` cambiado por `<\/` (si no, un texto con `</script>` rompería la página). |
| `__TITULO__` | `"{presentacion.titulo} · Propuesta para {cliente.nombre}"`, escapado para HTML. |
| `__DESCRIPCION__` | `presentacion.descripcion`, escapado para HTML. Se ve en la vista previa del link. |
| `__BUSQUEDA__` | Una o dos oraciones sobre qué es la página, escapadas para HTML. Solo la usa el visor de Claude. |

## En el sistema de gestión (Node / TypeScript)

1. Guardar `assets/plantilla.html` y `assets/esquema.json` en el proyecto. Cuando cambie la plantilla, se copian de nuevo.
2. Guardar cada presentación como un registro con su JSON (por ejemplo, una columna `jsonb` en Supabase o Postgres) y un `slug` (`bodega-los-alamos-2026-12`).
3. Validar el JSON con el esquema antes de guardar (con `ajv`).
4. Servir la presentación desde una ruta pública, generándola al vuelo o guardando el HTML ya armado.

```ts
import Ajv from "ajv/dist/2020";
import plantilla from "./presentaciones/plantilla.html?raw"; // o fs.readFileSync
import esquema from "./presentaciones/esquema.json";

const validar = new Ajv({ allErrors: true, strict: false }).compile(esquema);
const escHtml = (s: string) => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export function armarPresentacion(datos: any): string {
  if (!validar(datos)) throw new Error(JSON.stringify(validar.errors, null, 2));
  const titulo = `${datos.presentacion.titulo} · Propuesta para ${datos.cliente.nombre}`;
  const descripcion = datos.presentacion.descripcion ?? `Propuesta de Nuvvora para ${datos.cliente.nombre}.`;
  return plantilla
    .replaceAll("__TITULO__", escHtml(titulo))
    .replaceAll("__DESCRIPCION__", escHtml(descripcion))
    .replaceAll("__BUSQUEDA__", escHtml(`Presentación de Nuvvora para ${datos.cliente.nombre}.`))
    .replace("__DATOS__", () => JSON.stringify(datos).replaceAll("</", "<\\/"));
}
```

`replace` con una función evita que los `$` del JSON (precios como `$ 18.900`) se interpreten como patrones de reemplazo. Es un error fácil de cometer.

**Imágenes en el sistema**: cuando la presentación se sirve desde el dominio propio, conviene subir las fotos al storage (Supabase Storage, S3) y guardar en el JSON el link `https://`, en lugar de data URIs. El JSON queda chico y el navegador las guarda en caché. Los data URIs solo hacen falta para el visor de Claude o para mandar el archivo suelto.

**Formulario de carga**: el esquema sirve de guía para armar el formulario del sistema:

- un bloque "Cliente" con colores y logo;
- una lista ordenable de diapositivas;
- para cada diapositiva de tipo `maqueta`, un selector de pantalla con sus campos.

Un botón "Completar con IA" puede mandarle a Claude el rubro y los productos, junto con este skill, y recibir el `datos.json` listo.

## Servirlo desde el sitio de Nuvvora

El sitio (nuvvora-page, Next.js en CapRover) puede servirlas sin tocar su diseño:

- **Archivo estático**: copiar el HTML a `public/p/<slug>/index.html` y desplegar como siempre (skill `deploy-github`). El link queda `nuvvora.com/p/<slug>/`. Es simple, pero cada presentación nueva requiere un deploy.
- **Ruta dinámica**: una ruta `app/p/[slug]/route.ts` que lee el JSON (de la base del sistema o de una carpeta) y devuelve `armarPresentacion(datos)` con `Content-Type: text/html; charset=utf-8`. Así se crean presentaciones desde el sistema sin desplegar.

Conviene que estas páginas no se indexen. La plantilla ya trae `<meta name="robots" content="noindex">`.

## Publicarlo como link de Claude

Si la sesión tiene las herramientas de artifacts, publicá el HTML armado con `publish_files` (como `index.html`, con título "Propuesta para {cliente}" e ícono `slides`). Hay que tener en cuenta:

- La página queda privada para quien la publica, que la comparte desde claude.ai.
- Ese visor bloquea imágenes remotas. Por eso `armar.py` mete las imágenes adentro.
- Para cambiarla, se vuelve a armar y se republica sobre el mismo artifact (mismo `slug`, con su `base_version`). Así el link no cambia.

## Mandarlo suelto

El HTML funciona solo: se puede mandar como archivo por mail o WhatsApp y el cliente lo abre en el navegador. Las fuentes cargan de Google Fonts; sin internet, se usa la letra del sistema.
