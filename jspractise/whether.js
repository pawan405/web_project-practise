document.addEventListener("DOMContentLoaded", () => {
  const citypoint = document.getElementById("cityinput");
  const getweather = document.getElementById("getwhether");
  const weatherInfo = document.getElementById("weather-info");
  const cityname = document.getElementById("cityname");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("errormessage");
  const api_key = "7bb9fdaaf6114d9a14d040b9f4aaccce";

  
  getweather.addEventListener("click", async () => {
    const city = citypoint.value.trim();
    if (!city) return;

    try {
      const weatherdata = await fetchweatherdata(city);
      displaythedata(weatherdata, city);
    } catch (error) {
      showerror();
    }
  });

  // Fetch weather data from OpenWeatherMap
  async function fetchweatherdata(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("city not found");
    }

    const data = await response.json();
    return data;
  }

  // Display the weather data
  function displaythedata(data, city) {
    const main = data.main;
    const weather = data.weather;

    temperatureDisplay.textContent = `Temperature: ${main.temp} °C`;
    descriptionDisplay.textContent = `Weather: ${weather[0].description}`;
    cityname.textContent = city;

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

  // Show error message
  function showerror() {
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden");
  }
});
