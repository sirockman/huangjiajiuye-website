export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/baidu_verify_codeva-eOcnR8SlEX.html") {
      return new Response("a0d28ad40601b5258a00444689d9b6b1", {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=0, must-revalidate"
        }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
