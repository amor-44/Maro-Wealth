import "./style.css";

const cityNameElement = document.getElementById("city-name");
const temperatureElement = document.getElementById("temperature");
const weatherDescElement = document.getElementById("weather-desc");

const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind-speed");
const pressureElement = document.getElementById("pressure");

function getWeatherDescription(code) {
  if (code === 0) return "Clear Sky";
  if (code === 1 || code === 2 || code === 3) return "Partly Cloudy";
  if (code >= 45 && code <= 48) return "Foggy";
  if (code >= 51 && code <= 67) return "Rainy";
  if (code >= 71 && code <= 77) return "Snowy";
  return "Clear Sky";
}

async function getWeatherData() {
  try {
    cityNameElement.textContent = "Loading...";

    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=31.0364&longitude=31.3801&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m,weather_code";

    const response = await fetch(url);
    if (!response.ok) throw new Error("Network response was not ok");

    const data = await response.json();
    const current = data.current;

    cityNameElement.textContent = "Mansoura, Egypt";
    temperatureElement.textContent = `${current.temperature_2m}°C`;
    windElement.textContent = `${current.wind_speed_10m} km/h`;
    humidityElement.textContent = `${current.relative_humidity_2m}%`;
    pressureElement.textContent = `${current.surface_pressure} hPa`;

    weatherDescElement.textContent = getWeatherDescription(
      current.weather_code,
    );
  } catch (error) {
    console.error("Error fetching weather:", error);
    cityNameElement.textContent = "Error loading data";
  }
}

getWeatherData();

const gold21Element = document.getElementById("gold-21");
const gold24Element = document.getElementById("gold-24");

let currentBasePrice21K = 5750;

async function updateGoldPricesLive() {
  try {
    const mockLiveMarket = await new Promise((resolve) => {
      setTimeout(() => {
        const fluctuation = Math.floor(Math.random() * 11) - 5;

        currentBasePrice21K = currentBasePrice21K + fluctuation;

        const currentPrice24K = Math.round(currentBasePrice21K * (24 / 21));

        resolve({
          gold_21: currentBasePrice21K,
          gold_24: currentPrice24K,
        });
      }, 500);
    });

    gold21Element.textContent = mockLiveMarket.gold_21.toLocaleString();
    gold24Element.textContent = mockLiveMarket.gold_24.toLocaleString();
  } catch (error) {
    console.error("Error updating live gold prices:", error);
  }
}

gold21Element.textContent = "...";
gold24Element.textContent = "...";

updateGoldPricesLive();

setInterval(updateGoldPricesLive, 4000);
