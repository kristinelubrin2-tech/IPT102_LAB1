async function getWeather() {
  const city = document.getElementById("city").value;
  const resultDiv = document.getElementById("result");

  if (!city) {
    resultDiv.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  const apiKey = "bd790261756ebd177138c1ffab43c323"; // lagay mo API key mo dito

  resultDiv.innerHTML = `<div class="loader"></div><p>Loading...</p>`;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      resultDiv.innerHTML = "<p>City not found.</p>";
      return;
    }

    // Weather icon logic
    let icon = "☀️";
    const weather = data.weather[0].main.toLowerCase();

    if (weather.includes("cloud")) icon = "☁️";
    else if (weather.includes("rain")) icon = "🌧️";
    else if (weather.includes("storm")) icon = "⛈️";
    else if (weather.includes("snow")) icon = "❄️";

    resultDiv.innerHTML = `
      <h3>${icon} ${data.name}, ${data.sys.country}</h3>
      <p>🌡️ Temperature: ${data.main.temp}°C</p>
      <p>☁️ Condition: ${data.weather[0].description}</p>
      <p>💨 Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    resultDiv.innerHTML = "<p>Error fetching data.</p>";
    console.log(error);
  }
}