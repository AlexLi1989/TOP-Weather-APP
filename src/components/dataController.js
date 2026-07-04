//to process the data fetched from apis

const processWeatherData = (rawData) => {
  const resolvedAddress = rawData.resolvedAddress
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  const temp = rawData.currentConditions.temp;
  const tempInFahrenheit = ((temp * 9) / 5 + 32).toFixed(1);
  const feelsLikeTemp = rawData.currentConditions.feelslike;
  const feelsLikeTempInFahrenheit = ((feelsLikeTemp * 9) / 5 + 32).toFixed(1);
  const humidity = rawData.currentConditions.humidity;
  const condition = rawData.currentConditions.conditions;
  const conditionIcon = rawData.currentConditions.icon;

  return {
    resolvedAddress,
    temp,
    tempInFahrenheit,
    feelsLikeTemp,
    feelsLikeTempInFahrenheit,
    humidity,
    condition,
    conditionIcon,
  };
};

export default processWeatherData;
