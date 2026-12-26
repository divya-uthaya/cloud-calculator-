export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Test Worker
    if (url.pathname === "/api/health") {
      return Response.json({
        status: "success",
        message: "Cloud Calculator Worker is running!"
      });
    }

    // Test D1 Database binding
    if (url.pathname === "/api/db-test") {
      try {
        const result = await env.DB.prepare(
          "SELECT 1 AS connected"
        ).first();

        return Response.json({
          status: "success",
          database: "Connected",
          result
        });
      } catch (error) {
        return Response.json({
          status: "error",
          message: error.message
        }, { status: 500 });
      }
    }

    return new Response("Cloud Calculator API is running!");
  }
};
