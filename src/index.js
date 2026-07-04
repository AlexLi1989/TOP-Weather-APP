// import modules, initialize and handle event listeners
import "./styles.css";
import { fetchWeather, fetchWeatherGiphy } from "./components/api.js";
import processWeatherData from "./components/dataController.js";
import screenController from "./components/screenController.js";
import defaultWeatherImg from "./assets/default-weather.jpg";

// initialize the screen controller and unit
const screen = screenController();
let currentUnit = "C";
let cachedWeatherData = null; // cache the last fetched weather data

//form submit handler
const form = document.getElementById("weather-form");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const locationInput = document.getElementById("location-input").value.trim();
  screen.clearDisplay();
  screen.toggleLoading(true);
  try {
    const rawData = await fetchWeather(locationInput, currentUnit);
    const data = processWeatherData(rawData);
    cachedWeatherData = data; // cache the fetched weather data
    screen.renderWeather(cachedWeatherData, currentUnit);
    const gifRawData = await fetchWeatherGiphy(cachedWeatherData.condition);
    const gifUrl = gifRawData?.data?.images?.original?.url;
    if (gifUrl) {
      screen.renderGif(gifUrl);
    } // render gif if available
    else {
      screen.renderGif(defaultWeatherImg); // render default gif if no gif is available
    }
  } catch (error) {
    screen.showError(error); // show error message
  } finally {
    screen.toggleLoading(false);
  }
});

//toggle button for unit change
const toggleButton = document.getElementById("toggle-button");
toggleButton.addEventListener("click", () => {
  if (currentUnit === "C") {
    currentUnit = "F";
  } else {
    currentUnit = "C";
  }
  if (cachedWeatherData) {
    screen.renderWeather(cachedWeatherData, currentUnit);
  } else {
    return;
  } // do nothing if no cached data is available
});
