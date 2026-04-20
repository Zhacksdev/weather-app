"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

type Weather = {
  location: {
    name: string;
    localtime: string;
  };
  current: {
    temp_c: number;
    humidity: number;
    wind_kph: number;
    condition: {
      text: string;
      icon: string;
    };
  };
  forecast: {
    forecastday: {
      date: string;
      day: {
        avgtemp_c: number;
        condition: {
          icon: string;
        };
      };
    }[];
  };
  error?: {
    message: string;
  };
};

export default function Home() {
  const [city, setCity] = useState("Surabaya");
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/weather?city=${city}`);
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      if (city) fetchWeather();
    }, 700);

    return () => clearTimeout(delay);
  }, [city]);

  const getBackground = () => {
    if (!weather?.current) return "from-slate-900 to-slate-700";

    const condition = weather.current.condition.text.toLowerCase();

    if (condition.includes("rain")) return "from-blue-900 to-blue-500";
    if (condition.includes("cloud")) return "from-gray-800 to-gray-500";
    if (condition.includes("sun")) return "from-yellow-500 to-orange-400";

    return "from-sky-900 to-sky-500";
  };

  return (
    <main
      className={`min-h-screen flex flex-col items-center justify-center bg-gradient-to-br ${getBackground()} text-white transition-all duration-500`}
    >
      {/* CARD */}
      <div className="w-[350px] bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-lg font-semibold">Weather</h1>
          <span className="text-sm opacity-70">
            {weather?.location?.localtime || "--"}
          </span>
        </div>

        {/* INPUT */}
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..."
          className="w-full px-4 py-2 rounded-xl bg-white/20 placeholder-white/60 focus:outline-none mb-4"
        />

        {/* LOADING */}
        {loading && (
          <div className="text-center py-4 animate-pulse">Loading...</div>
        )}

        {/* ERROR */}
        {weather?.error && (
          <p className="text-red-300 text-sm text-center">
            {weather.error.message}
          </p>
        )}

        {/* MAIN WEATHER */}
        {weather && weather.current && (
          <div className="text-center">
            <h2 className="text-2xl font-bold">{weather.location.name}</h2>

            <div className="flex justify-center my-2">
              <Image
                src={`https:${weather.current.condition.icon}`}
                alt="weather icon"
                width={80}
                height={80}
              />
            </div>

            <p className="text-4xl font-semibold">{weather.current.temp_c}°</p>

            <p className="opacity-80">{weather.current.condition.text}</p>

            {/* EXTRA INFO */}
            <div className="flex justify-between mt-4 text-sm opacity-80">
              <span>💧 {weather.current.humidity}%</span>
              <span>💨 {weather.current.wind_kph} km/h</span>
            </div>
          </div>
        )}

        {/* FORECAST */}
        {weather?.forecast?.forecastday && (
          <div className="flex justify-between mt-6">
            {weather.forecast.forecastday.map((day, i) => (
              <div key={i} className="text-center text-sm">
                <p className="opacity-70">
                  {new Date(day.date).toLocaleDateString("en-US", {
                    weekday: "short",
                  })}
                </p>

                <Image
                  src={`https:${day.day.condition.icon}`}
                  alt="icon"
                  width={40}
                  height={40}
                />

                <p>{day.day.avgtemp_c}°</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
