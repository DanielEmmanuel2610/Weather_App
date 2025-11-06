// 🌤️ Weather App - Complete JavaScript

// === API KEY ===
const API_KEY = "f3cf421445e41b16d7369d04990192a7";

// === SELECT ELEMENTS FROM HTML ===
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const weatherContent = document.getElementById("weatherContent");
const errorDiv = document.getElementById("error");

const cityName = document.getElementById("cityName");
const date = document.getElementById("date");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const windSpeed = document.getElementById("windSpeed");
const humidity = document.getElementById("humidity");
const feelsLike = document.getElementById("feelsLike");

// === FUNCTION: Fetch Weather Data ===
async function getWeather(city) {
  try {
    // Show loading, hide other sections
    loading.style.display = "block";
    weatherContent.style.display = "none";
    errorDiv.style.display = "none";

    // Fetch data from OpenWeatherMap API
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${API_KEY}&units=metric`
    );

    // If response is not OK, handle error
    if (!response.ok) {
      throw new Error("City not found");
    }

    // Convert data to JSON
    const data = await response.json();

    // Display weather data
    displayWeather(data);
  } catch (error) {
    console.error("Error fetching weather:", error);
    showError();
  }
}

// === FUNCTION: Display Weather Data on Page ===
function displayWeather(data) {
  // Hide loading and show weather info
  loading.style.display = "none";
  weatherContent.style.display = "block";

  // Display basic details
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  date.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Set weather icon
  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  weatherIcon.alt = data.weather[0].description;

  // Show weather details
  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  description.textContent = data.weather[0].description;
  windSpeed.textContent = `${data.wind.speed} km/h`;
  humidity.textContent = `${data.main.humidity}%`;
  feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
}

// === FUNCTION: Show Error Message ===
function showError() {
  loading.style.display = "none";
  weatherContent.style.display = "none";
  errorDiv.style.display = "block";
  errorDiv.textContent =
    "❌ City not found. Please check the spelling and try again!";
}

// === EVENT LISTENERS ===

// When "Search" button is clicked
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    alert("Please enter a city name first!");
  }
});

// When user presses Enter key inside input box
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) {
      getWeather(city);
    } else {
      alert("Please enter a city name first!");
    }
  }
});

// Default load (example city)
getWeather("London");
