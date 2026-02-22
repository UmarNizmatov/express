const WEATHER_API_KEY = "55fff64659d60d7064b49a3e0d4c7841";

export async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    const result = {
      city: data.name,
      temperature: Math.round(data.main.temp),
      status: data.weather[0].main,
    };
    return result;
  } catch (error) {
    return { Error: "Invalid City Name" };
  }
}
export function getDate() {
  let now = new Date();

  let year = now.getFullYear();
  let month = String(now.getMonth() + 1).padStart(2, "0");
  let day = String(now.getDate()).padStart(2, "0");

  let hours = String(now.getHours()).padStart(2, "0");
  let minutes = String(now.getMinutes()).padStart(2, "0");
  let seconds = String(now.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
