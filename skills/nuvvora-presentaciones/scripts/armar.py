#!/usr/bin/env python3
"""Arma una presentación de Nuvvora: un solo archivo HTML listo para enviar.

Uso:
    python3 scripts/armar.py datos.json                 # escribe <nombre-del-cliente>.html junto al JSON
    python3 scripts/armar.py datos.json -o salida.html
    python3 scripts/armar.py datos.json --solo-validar  # revisa los datos sin escribir nada

Qué hace:
  1. Valida los datos contra assets/esquema.json y muestra cada error con su ubicación.
  2. Mete adentro del archivo las imágenes locales (logo, fotos de productos) como data URI,
     así el HTML funciona solo, sin carpetas al lado, también en el visor de Claude.
  3. Inyecta los datos en assets/plantilla.html y completa título y descripción (lo que se ve
     en la vista previa del link en WhatsApp).

Solo usa la biblioteca estándar de Python.
"""
import argparse
import base64
import html
import json
import mimetypes
import re
import sys
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PLANTILLA = RAIZ / "assets" / "plantilla.html"
ESQUEMA = RAIZ / "assets" / "esquema.json"
CAMPOS_IMAGEN = {"logo", "imagen", "imagenes"}
MIME_PERMITIDOS = {"image/png", "image/jpeg", "image/webp", "image/gif", "image/svg+xml"}


# ---------- validación (subconjunto de JSON Schema suficiente para esquema.json) ----------
def _tipo_ok(valor, tipo):
    tipos = tipo if isinstance(tipo, list) else [tipo]
    for t in tipos:
        if t == "string" and isinstance(valor, str): return True
        if t == "number" and isinstance(valor, (int, float)) and not isinstance(valor, bool): return True
        if t == "integer" and isinstance(valor, int) and not isinstance(valor, bool): return True
        if t == "boolean" and isinstance(valor, bool): return True
        if t == "array" and isinstance(valor, list): return True
        if t == "object" and isinstance(valor, dict): return True
        if t == "null" and valor is None: return True
    return False


def validar(valor, esquema, raiz, ruta="datos"):
    errores = []
    if "$ref" in esquema:
        destino = raiz
        for parte in esquema["$ref"].lstrip("#/").split("/"):
            destino = destino[parte]
        errores += validar(valor, destino, raiz, ruta)
    if "type" in esquema and not _tipo_ok(valor, esquema["type"]):
        return errores + [f"{ruta}: tiene que ser {esquema['type']}, vino {type(valor).__name__}"]
    if "const" in esquema and valor != esquema["const"]:
        errores.append(f"{ruta}: tiene que ser \"{esquema['const']}\"")
    if "enum" in esquema and valor not in esquema["enum"]:
        errores.append(f"{ruta}: \"{valor}\" no es válido. Opciones: {', '.join(map(str, esquema['enum']))}")
    if isinstance(valor, str):
        if len(valor) < esquema.get("minLength", 0):
            errores.append(f"{ruta}: no puede estar vacío")
        if "pattern" in esquema and not re.search(esquema["pattern"], valor):
            errores.append(f"{ruta}: \"{valor}\" no tiene el formato esperado ({esquema['pattern']})")
    if isinstance(valor, (int, float)) and not isinstance(valor, bool):
        if "minimum" in esquema and valor < esquema["minimum"]:
            errores.append(f"{ruta}: tiene que ser {esquema['minimum']} o más")
        if "maximum" in esquema and valor > esquema["maximum"]:
            errores.append(f"{ruta}: tiene que ser {esquema['maximum']} o menos")
    if isinstance(valor, list):
        if len(valor) < esquema.get("minItems", 0):
            errores.append(f"{ruta}: necesita al menos {esquema['minItems']} elementos")
        if "maxItems" in esquema and len(valor) > esquema["maxItems"]:
            errores.append(f"{ruta}: admite como máximo {esquema['maxItems']} elementos (tiene {len(valor)})")
        if "items" in esquema:
            for i, v in enumerate(valor):
                errores += validar(v, esquema["items"], raiz, f"{ruta}[{i}]")
    if isinstance(valor, dict):
        for req in esquema.get("required", []):
            if req not in valor:
                errores.append(f"{ruta}: falta \"{req}\"")
        props = esquema.get("properties", {})
        for k, v in valor.items():
            if k in props:
                errores += validar(v, props[k], raiz, f"{ruta}.{k}")
            elif esquema.get("additionalProperties") is False:
                errores.append(f"{ruta}: campo desconocido \"{k}\" (válidos: {', '.join(props)})")
    if "oneOf" in esquema and isinstance(valor, dict):
        # Las variantes se distinguen por "tipo": se valida contra la que corresponde.
        opciones = [o for o in esquema["oneOf"] if "tipo" in o.get("properties", {})]
        elegida = next((o for o in opciones if o["properties"]["tipo"].get("const") == valor.get("tipo")), None)
        if elegida is None:
            validos = ", ".join(o["properties"]["tipo"]["const"] for o in opciones)
            errores.append(f"{ruta}.tipo: \"{valor.get('tipo')}\" no existe. Tipos válidos: {validos}")
        else:
            errores += validar(valor, elegida, raiz, ruta)
    return errores


# ---------- imágenes ----------
def a_data_uri(ruta_txt, base, avisos):
    if not isinstance(ruta_txt, str) or not ruta_txt or ruta_txt.startswith("data:"):
        return ruta_txt
    if re.match(r"^https?://", ruta_txt):
        avisos.append(f"Imagen remota sin incrustar: {ruta_txt}. En el visor de Claude no carga; mejor descargarla y pasar la ruta local.")
        return ruta_txt
    ruta = (base / ruta_txt).expanduser().resolve() if not Path(ruta_txt).is_absolute() else Path(ruta_txt)
    if not ruta.is_file():
        raise FileNotFoundError(f"No encuentro la imagen \"{ruta_txt}\" (busqué en {ruta})")
    mime = mimetypes.guess_type(ruta.name)[0]
    if mime not in MIME_PERMITIDOS:
        raise ValueError(f"La imagen {ruta.name} es {mime or 'de un formato desconocido'}. Usá PNG, JPG, WEBP, GIF o SVG.")
    peso = ruta.stat().st_size
    if peso > 1_500_000:
        avisos.append(f"{ruta.name} pesa {peso / 1e6:.1f} MB: conviene achicarla (menos de 400 KB) para que el link abra rápido.")
    return f"data:{mime};base64,{base64.b64encode(ruta.read_bytes()).decode()}"


def incrustar(nodo, base, avisos):
    if isinstance(nodo, dict):
        for k, v in nodo.items():
            if k in CAMPOS_IMAGEN:
                nodo[k] = [a_data_uri(x, base, avisos) for x in v] if isinstance(v, list) else a_data_uri(v, base, avisos)
            else:
                incrustar(v, base, avisos)
    elif isinstance(nodo, list):
        for v in nodo:
            incrustar(v, base, avisos)


# ---------- armado ----------
def slug(texto):
    t = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-") or "presentacion"


def armar(datos, base):
    avisos = []
    incrustar(datos, base, avisos)
    cliente = datos["cliente"]["nombre"]
    pres = datos["presentacion"]
    titulo = f"{pres['titulo']} · Propuesta para {cliente}"
    descripcion = pres.get("descripcion") or f"Propuesta de Nuvvora para {cliente}."
    busqueda = (f"Presentación en diapositivas de Nuvvora para {cliente}: muestra cómo quedaría su "
                f"{datos['cliente'].get('rubro', 'negocio')} con maquetas de pantallas en computadora y celular. "
                "Se recorre con flechas o deslizando.")[:590]
    # "</" dentro del JSON cerraría el <script>: se escapa.
    js = json.dumps(datos, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    salida = PLANTILLA.read_text(encoding="utf-8")
    for marca, valor in (("__TITULO__", titulo), ("__DESCRIPCION__", descripcion), ("__BUSQUEDA__", busqueda)):
        salida = salida.replace(marca, html.escape(valor, quote=True))
    if salida.count("__DATOS__") != 1:
        raise RuntimeError("La plantilla tiene que tener exactamente un __DATOS__")
    return salida.replace("__DATOS__", js), avisos


def main():
    ap = argparse.ArgumentParser(description="Arma una presentación HTML de Nuvvora a partir de un JSON.")
    ap.add_argument("datos", type=Path)
    ap.add_argument("-o", "--salida", type=Path)
    ap.add_argument("--solo-validar", action="store_true")
    a = ap.parse_args()

    try:
        datos = json.loads(a.datos.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        sys.exit(f"El JSON no es válido: {e}")
    esquema = json.loads(ESQUEMA.read_text(encoding="utf-8"))
    errores = validar(datos, esquema, esquema)
    if errores:
        print(f"Hay {len(errores)} problema(s) en los datos:", file=sys.stderr)
        for e in errores:
            print("  -", e, file=sys.stderr)
        sys.exit(1)
    if a.solo_validar:
        print(f"Datos válidos: {len(datos['diapositivas'])} diapositivas.")
        return

    try:
        html_final, avisos = armar(datos, a.datos.resolve().parent)
    except (FileNotFoundError, ValueError, RuntimeError) as e:
        sys.exit(str(e))
    salida = a.salida or a.datos.resolve().parent / f"{slug(datos['cliente']['nombre'])}.html"
    salida.parent.mkdir(parents=True, exist_ok=True)
    salida.write_text(html_final, encoding="utf-8")
    for av in avisos:
        print("Aviso:", av)
    print(f"Listo: {salida} ({salida.stat().st_size / 1024:.0f} KB, {len(datos['diapositivas'])} diapositivas)")


if __name__ == "__main__":
    main()
