// create modules for apis, data controller and screen controller

import { fetchWeather, fetchWeatherGiphy } from "./components/api.js";

//testing
async function testData() {
  const data = await fetchWeather("paris");
  console.log("這是完整的資料物件：", data);
}

testData();
