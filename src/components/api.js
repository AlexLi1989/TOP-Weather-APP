// to fetch data from visual crossing api and .json() it
const fetchWeather = async (locationInput, unitInput) => {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${locationInput}?unitGroup=metric&key=BPZVK2SCLUJP4TZJZK33RUZWT&contentType=json`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error：${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
};
// to fetch data from giphy api and .json() it
const fetchWeatherGiphy = async (weather) => {
  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/translate?api_key=JnggetAr2IvmYp4C3Ze9OpUDfBS5g5NQ&s=${weather}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error：${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather gif:", error);
  }
};

export { fetchWeather, fetchWeatherGiphy };
