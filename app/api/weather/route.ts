export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get("city") || "Surabaya";

    const res = await fetch(
      `http://api.weatherapi.com/v1/forecast.json?key=${process.env.WEATHER_API_KEY}&q=${city}&days=3`,
      {
        cache: "no-store",
      }
    );

    const data = await res.json();

    return Response.json(data);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: { message: "Failed to fetch weather" } },
      { status: 500 }
    );
  }
}