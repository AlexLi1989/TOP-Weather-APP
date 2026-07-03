//to process the data fetched from apis
import { fetchWeather, fetchWeatherGiphy } from "./api.js";

const processWeatherData = async (weatherData) => {
  try {
    const processedWeatherData = await fetchWeather(weatherData);
    console.log(processedWeatherData);
  } catch (error) {
    console.error("Error processing weather data:", error);
  }
};
