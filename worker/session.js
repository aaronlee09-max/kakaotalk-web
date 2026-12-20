export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/session") {
      return Response.json({
        status: "not_configured",
        message: "CloudHandset enterprise API credentials and embedded-session contract are required."
      }, {
        headers: { "Cache-Control": "no-store" }
      });
    }
    return new Response("Not found", { status: 404 });
  }
};