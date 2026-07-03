// import modules, initialize and handle event listeners

import { fetchWeather, fetchWeatherGiphy } from "./components/api.js";
import { processWeatherData } from "./components/dataController.js";
//testing
async function testData() {
  const data = await fetchWeather("paris");
  console.log("這是完整的資料物件：", data);
}

testData();
