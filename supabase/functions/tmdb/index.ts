// TMDB proxy edge function — keeps the v4 read token server-side.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const rawToken = Deno.env.get("TMDB_API_KEY");
  const token = rawToken?.trim().replace(/^["']|["']$/g, "");
  if (!token) {
    return new Response(JSON.stringify({ error: "TMDB_API_KEY not configured" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const url = new URL(req.url);
    // Path after /tmdb/  → forwarded to TMDB
    // e.g. /functions/v1/tmdb/trending/all/week  → /3/trending/all/week
    const idx = url.pathname.indexOf("/tmdb/");
    const tmdbPath = idx >= 0 ? url.pathname.slice(idx + "/tmdb/".length) : "";
    if (!tmdbPath) {
      return new Response(JSON.stringify({ error: "Missing TMDB path" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const target = new URL(`https://api.themoviedb.org/3/${tmdbPath}`);
    url.searchParams.forEach((v, k) => target.searchParams.set(k, v));
    if (!target.searchParams.has("language")) target.searchParams.set("language", "en-US");

    // Support both TMDB key formats:
    //  - v4 "API Read Access Token" (long JWT, starts with "eyJ") → Bearer header
    //  - v3 "API Key" (32-char hex) → api_key query param
    const isV4 = token.startsWith("eyJ") && token.length > 60;
    const headers: Record<string, string> = {
      accept: "application/json",
      "user-agent": "nova-streaming/1.0",
      "accept-encoding": "identity",
    };
    if (isV4) {
      headers.Authorization = `Bearer ${token}`;
    } else {
      target.searchParams.set("api_key", token);
    }
    // Retry on transient TLS / "unexpected end of file" errors.
    let body: ArrayBuffer | null = null;
    let status = 500;
    let lastErr: unknown = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await fetch(target.toString(), { headers });
        body = await res.arrayBuffer();
        status = res.status;
        lastErr = null;
        break;
      } catch (err) {
        lastErr = err;
        await new Promise((r) => setTimeout(r, 250 * (attempt + 1)));
      }
    }
    if (lastErr || !body) {
      return new Response(JSON.stringify({ error: `Upstream fetch failed: ${String(lastErr)}` }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    return new Response(body, {
      status,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
