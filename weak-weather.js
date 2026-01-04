export async function weekWeather(cityName, apikey) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=${apikey}`,
  );
  const data = await response.json();
  const dailyForecast = data.list.filter((item) =>
    item.dt_txt.includes("12:00:00"),
  );
  return dailyForecast.map((item) => ({
    day: new Date(item.dt * 1000).toLocaleDateString("en-US", {
      weekday: "short",
      timeZone: "Asia/Kabul",
    }),
    temp: Math.round(item.main.temp),
    feels_like: Math.round(item.main.feels_like),
    icon: item.weather[0].icon,
  }));
}
