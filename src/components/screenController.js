//screen controller for rendering all DOM related elements

const screenController = () => {
  //DOM elements
  const cityNameElement = document.getElementById("city");
  const tempElement = document.getElementById("temp");
  const feelsLikeTempElement = document.getElementById("feels-like-temp");
  const toggleElement = document.getElementById("toggle-button");
  const humidityElement = document.getElementById("humidity");
  const conditionElement = document.getElementById("condition");
  const loadingElement = document.getElementById("loading");
  const errorElement = document.getElementById("error");
  const gifElement = document.getElementById("condition-gif");

  // function to clear previous data
  function clearDisplay() {
    cityNameElement.textContent = "";
    tempElement.textContent = "";
    feelsLikeTempElement.textContent = "";
    humidityElement.textContent = "";
    conditionElement.textContent = "";
    errorElement.textContent = "";
    gifElement.src = ""; //clear gif
    gifElement.classList.add("hidden");
  }

  //renderer
  const renderWeather = (data, unit) => {
    //render new data
    cityNameElement.textContent = data.resolvedAddress;
    tempElement.textContent =
      unit === "C"
        ? `${data.temp}°${unit}`
        : `${data.tempInFahrenheit}°${unit}`;
    feelsLikeTempElement.textContent =
      unit === "C"
        ? `${data.feelsLikeTemp}°${unit}`
        : `${data.feelsLikeTempInFahrenheit}°${unit}`;
    humidityElement.textContent = `${data.humidity}%`;
    conditionElement.textContent = data.condition;
  };

  //toggler loading state
  const toggleLoading = (isLoading) => {
    loadingElement.classList.toggle("hidden", !isLoading);
  };

  //show error message
  const showError = (error) => {
    errorElement.textContent = error.message;
  };

  //render gif
  const renderGif = (url) => {
    gifElement.src = url;
    gifElement.classList.remove("hidden");
  };

  return {
    clearDisplay,
    renderWeather,
    toggleLoading,
    showError,
    renderGif,
  };
};
export default screenController;
