export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  const key = process.env.INDEXNOW_KEY?.trim();

  if (!key) {
    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }

  return new Response(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
