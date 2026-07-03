// to fetch data from visual crossing api and .json() it
const fetchWeather = async (locationInput, unitInput) => {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${locationInput}?unitGroup=metric&key=BPZVK2SCLUJP4TZJZK33RUZWT&contentType=json`,
  );
  const data = await response.json();
  return data;
};
// to fetch data from giphy api and .json() it
const fetchWeatherGiphy = async (weather) => {
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/translate?api_key=JnggetAr2IvmYp4C3Ze9OpUDfBS5g5NQ&s=${weather}`,
  );
  const data = await response.json();
  return data;
};

export { fetchWeather, fetchWeatherGiphy };
