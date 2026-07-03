// create modules for apis, data controller and screen controller

import { fetchWeather, fetchWeatherGiphy } from "./api.js";
import { dataController } from "./dataController.js";
import { screenController } from "./screenController.js";

//testing
async function testData() {
  const data = await fetchWeather("Taipei");
  console.log("這是完整的資料物件：", data);
}

testData();
