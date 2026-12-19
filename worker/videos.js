// Worker que corre SOLO para /videos/* (ver "run_worker_first" en wrangler.jsonc). El resto del sitio lo sirve
// Cloudflare directo desde out/, sin ejecutar código.
//
// Por qué existe: los assets estáticos de Workers ignoran el encabezado Range y siempre responden el archivo
// entero (200). Safari en iPhone exige respuestas parciales (206) para reproducir un video; sin esto, los videos
// de Casos no arrancan en iOS. Acá se toma el archivo de los assets y se devuelve solo el tramo pedido.

export default {
  async fetch(request, env) {
    const respuesta = await env.ASSETS.fetch(request);
    const range = request.headers.get("Range");

    // Sin Range, o si la respuesta no es el archivo completo (304, 404, o un 206 si algún día los assets lo
    // soportan), se devuelve tal cual, avisando que se aceptan pedidos parciales.
    if (!range || respuesta.status !== 200) {
      if (respuesta.status !== 200) return respuesta;
      const encabezados = new Headers(respuesta.headers);
      encabezados.set("Accept-Ranges", "bytes");
      return new Response(respuesta.body, { status: 200, headers: encabezados });
    }

    const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m || (m[1] === "" && m[2] === "")) return respuesta;

    const cuerpo = await respuesta.arrayBuffer();
    const total = cuerpo.byteLength;
    let inicio;
    let fin;
    if (m[1] === "") {
      // "bytes=-500": los últimos 500 bytes.
      inicio = Math.max(total - Number(m[2]), 0);
      fin = total - 1;
    } else {
      inicio = Number(m[1]);
      fin = m[2] === "" ? total - 1 : Math.min(Number(m[2]), total - 1);
    }

    if (inicio >= total || inicio > fin) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
    }

    const encabezados = new Headers(respuesta.headers);
    encabezados.set("Accept-Ranges", "bytes");
    encabezados.set("Content-Range", `bytes ${inicio}-${fin}/${total}`);
    encabezados.set("Content-Length", String(fin - inicio + 1));
    return new Response(cuerpo.slice(inicio, fin + 1), { status: 206, headers: encabezados });
  },
};
