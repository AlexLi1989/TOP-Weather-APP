/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/default-weather.jpg"
/*!****************************************!*\
  !*** ./src/assets/default-weather.jpg ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "738aec12cd410585c90e.jpg";

/***/ },

/***/ "./src/components/api.js"
/*!*******************************!*\
  !*** ./src/components/api.js ***!
  \*******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   fetchWeather: () => (/* binding */ fetchWeather),\n/* harmony export */   fetchWeatherGiphy: () => (/* binding */ fetchWeatherGiphy)\n/* harmony export */ });\n// to fetch data from visual crossing api and .json() it\nconst fetchWeather = async (locationInput, unitInput) => {\n  try {\n    const response = await fetch(\n      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${locationInput}?unitGroup=metric&key=BPZVK2SCLUJP4TZJZK33RUZWT&contentType=json`,\n    );\n    if (!response.ok) {\n      throw new Error(`HTTP error：${response.status}`);\n    }\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error(\"Error fetching weather data:\", error);\n    throw error;\n  }\n};\n// to fetch data from giphy api and .json() it\nconst fetchWeatherGiphy = async (weather) => {\n  try {\n    const response = await fetch(\n      `https://api.giphy.com/v1/gifs/translate?api_key=JnggetAr2IvmYp4C3Ze9OpUDfBS5g5NQ&s=${weather}`,\n    );\n    if (!response.ok) {\n      throw new Error(`HTTP error：${response.status}`);\n    }\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error(\"Error fetching weather gif:\", error);\n  }\n};\n\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29tcG9uZW50cy9hcGkuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDZGQUE2RixjQUFjO0FBQzNHO0FBQ0E7QUFDQSxvQ0FBb0MsZ0JBQWdCO0FBQ3BEO0FBQ0E7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNEZBQTRGLFFBQVE7QUFDcEc7QUFDQTtBQUNBLG9DQUFvQyxnQkFBZ0I7QUFDcEQ7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7QUFDQTs7QUFFMkMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly93ZWF0aGVyLWFwcC8uL3NyYy9jb21wb25lbnRzL2FwaS5qcz83MDc3Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIHRvIGZldGNoIGRhdGEgZnJvbSB2aXN1YWwgY3Jvc3NpbmcgYXBpIGFuZCAuanNvbigpIGl0XG5jb25zdCBmZXRjaFdlYXRoZXIgPSBhc3luYyAobG9jYXRpb25JbnB1dCwgdW5pdElucHV0KSA9PiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChcbiAgICAgIGBodHRwczovL3dlYXRoZXIudmlzdWFsY3Jvc3NpbmcuY29tL1Zpc3VhbENyb3NzaW5nV2ViU2VydmljZXMvcmVzdC9zZXJ2aWNlcy90aW1lbGluZS8ke2xvY2F0aW9uSW5wdXR9P3VuaXRHcm91cD1tZXRyaWMma2V5PUJQWlZLMlNDTFVKUDRUWkpaSzMzUlVaV1QmY29udGVudFR5cGU9anNvbmAsXG4gICAgKTtcbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYEhUVFAgZXJyb3LvvJoke3Jlc3BvbnNlLnN0YXR1c31gKTtcbiAgICB9XG4gICAgY29uc3QgZGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgICByZXR1cm4gZGF0YTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZmV0Y2hpbmcgd2VhdGhlciBkYXRhOlwiLCBlcnJvcik7XG4gICAgdGhyb3cgZXJyb3I7XG4gIH1cbn07XG4vLyB0byBmZXRjaCBkYXRhIGZyb20gZ2lwaHkgYXBpIGFuZCAuanNvbigpIGl0XG5jb25zdCBmZXRjaFdlYXRoZXJHaXBoeSA9IGFzeW5jICh3ZWF0aGVyKSA9PiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChcbiAgICAgIGBodHRwczovL2FwaS5naXBoeS5jb20vdjEvZ2lmcy90cmFuc2xhdGU/YXBpX2tleT1KbmdnZXRBcjJJdm1ZcDRDM1plOU9wVURmQlM1ZzVOUSZzPSR7d2VhdGhlcn1gLFxuICAgICk7XG4gICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGBIVFRQIGVycm9y77yaJHtyZXNwb25zZS5zdGF0dXN9YCk7XG4gICAgfVxuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgcmV0dXJuIGRhdGE7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIHdlYXRoZXIgZ2lmOlwiLCBlcnJvcik7XG4gIH1cbn07XG5cbmV4cG9ydCB7IGZldGNoV2VhdGhlciwgZmV0Y2hXZWF0aGVyR2lwaHkgfTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/components/api.js\n\n}");

/***/ },

/***/ "./src/components/dataController.js"
/*!******************************************!*\
  !*** ./src/components/dataController.js ***!
  \******************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n//to process the data fetched from apis\n\nconst processWeatherData = (rawData) => {\n  const resolvedAddress = rawData.resolvedAddress\n    .split(\" \")\n    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))\n    .join(\" \");\n  const temp = rawData.currentConditions.temp;\n  const tempInFahrenheit = (temp * 9) / 5 + 32;\n  const feelsLikeTemp = rawData.currentConditions.feelslike;\n  const feelsLikeTempInFahrenheit = (feelsLikeTemp * 9) / 5 + 32;\n  const humidity = rawData.currentConditions.humidity;\n  const condition = rawData.currentConditions.conditions;\n  const conditionIcon = rawData.currentConditions.icon;\n\n  return {\n    resolvedAddress,\n    temp,\n    tempInFahrenheit,\n    feelsLikeTemp,\n    feelsLikeTempInFahrenheit,\n    humidity,\n    condition,\n    conditionIcon,\n  };\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (processWeatherData);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29tcG9uZW50cy9kYXRhQ29udHJvbGxlci5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsaUVBQWUsa0JBQWtCLEVBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly93ZWF0aGVyLWFwcC8uL3NyYy9jb21wb25lbnRzL2RhdGFDb250cm9sbGVyLmpzPzMwNTQiXSwic291cmNlc0NvbnRlbnQiOlsiLy90byBwcm9jZXNzIHRoZSBkYXRhIGZldGNoZWQgZnJvbSBhcGlzXG5cbmNvbnN0IHByb2Nlc3NXZWF0aGVyRGF0YSA9IChyYXdEYXRhKSA9PiB7XG4gIGNvbnN0IHJlc29sdmVkQWRkcmVzcyA9IHJhd0RhdGEucmVzb2x2ZWRBZGRyZXNzXG4gICAgLnNwbGl0KFwiIFwiKVxuICAgIC5tYXAoKHdvcmQpID0+IHdvcmQuY2hhckF0KDApLnRvVXBwZXJDYXNlKCkgKyB3b3JkLnNsaWNlKDEpKVxuICAgIC5qb2luKFwiIFwiKTtcbiAgY29uc3QgdGVtcCA9IHJhd0RhdGEuY3VycmVudENvbmRpdGlvbnMudGVtcDtcbiAgY29uc3QgdGVtcEluRmFocmVuaGVpdCA9ICh0ZW1wICogOSkgLyA1ICsgMzI7XG4gIGNvbnN0IGZlZWxzTGlrZVRlbXAgPSByYXdEYXRhLmN1cnJlbnRDb25kaXRpb25zLmZlZWxzbGlrZTtcbiAgY29uc3QgZmVlbHNMaWtlVGVtcEluRmFocmVuaGVpdCA9IChmZWVsc0xpa2VUZW1wICogOSkgLyA1ICsgMzI7XG4gIGNvbnN0IGh1bWlkaXR5ID0gcmF3RGF0YS5jdXJyZW50Q29uZGl0aW9ucy5odW1pZGl0eTtcbiAgY29uc3QgY29uZGl0aW9uID0gcmF3RGF0YS5jdXJyZW50Q29uZGl0aW9ucy5jb25kaXRpb25zO1xuICBjb25zdCBjb25kaXRpb25JY29uID0gcmF3RGF0YS5jdXJyZW50Q29uZGl0aW9ucy5pY29uO1xuXG4gIHJldHVybiB7XG4gICAgcmVzb2x2ZWRBZGRyZXNzLFxuICAgIHRlbXAsXG4gICAgdGVtcEluRmFocmVuaGVpdCxcbiAgICBmZWVsc0xpa2VUZW1wLFxuICAgIGZlZWxzTGlrZVRlbXBJbkZhaHJlbmhlaXQsXG4gICAgaHVtaWRpdHksXG4gICAgY29uZGl0aW9uLFxuICAgIGNvbmRpdGlvbkljb24sXG4gIH07XG59O1xuXG5leHBvcnQgZGVmYXVsdCBwcm9jZXNzV2VhdGhlckRhdGE7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/components/dataController.js\n\n}");

/***/ },

/***/ "./src/components/screenController.js"
/*!********************************************!*\
  !*** ./src/components/screenController.js ***!
  \********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n//screen controller for rendering all DOM related elements\n\nconst screenController = () => {\n  //DOM elements\n  const cityNameElement = document.getElementById(\"city\");\n  const tempElement = document.getElementById(\"temp\");\n  const feelsLikeTempElement = document.getElementById(\"feels-like-temp\");\n  const toggleElement = document.getElementById(\"toggle-button\");\n  const humidityElement = document.getElementById(\"humidity\");\n  const conditionElement = document.getElementById(\"condition\");\n  const loadingElement = document.getElementById(\"loading\");\n  const errorElement = document.getElementById(\"error\");\n  const gifElement = document.getElementById(\"condition-gif\");\n\n  // function to clear previous data\n  function clearDisplay() {\n    cityNameElement.textContent = \"\";\n    tempElement.textContent = \"\";\n    feelsLikeTempElement.textContent = \"\";\n    humidityElement.textContent = \"\";\n    conditionElement.textContent = \"\";\n    errorElement.textContent = \"\";\n    gifElement.src = \"\"; //clear gif\n  }\n\n  //renderer\n  const renderWeather = (data, unit) => {\n    //render new data\n    cityNameElement.textContent = data.resolvedAddress;\n    tempElement.textContent =\n      unit === \"C\"\n        ? `${data.temp}°${unit}`\n        : `${data.tempInFahrenheit}°${unit}`;\n    feelsLikeTempElement.textContent =\n      unit === \"C\"\n        ? `${data.feelsLikeTemp}°${unit}`\n        : `${data.feelsLikeTempInFahrenheit}°${unit}`;\n    humidityElement.textContent = `${data.humidity}%`;\n    conditionElement.textContent = data.condition;\n  };\n\n  //toggler loading state\n  const toggleLoading = (isLoading) => {\n    loadingElement.classList.toggle(\"hidden\", !isLoading);\n  };\n\n  //show error message\n  const showError = (error) => {\n    errorElement.textContent = error.message;\n  };\n\n  //render gif\n  const renderGif = (url) => (gifElement.src = url);\n\n  return {\n    clearDisplay,\n    renderWeather,\n    toggleLoading,\n    showError,\n    renderGif,\n  };\n};\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (screenController);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29tcG9uZW50cy9zY3JlZW5Db250cm9sbGVyLmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx5QkFBeUI7QUFDekI7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsYUFBYSxVQUFVLEdBQUcsS0FBSztBQUMvQixhQUFhLHNCQUFzQixHQUFHLEtBQUs7QUFDM0M7QUFDQTtBQUNBLGFBQWEsbUJBQW1CLEdBQUcsS0FBSztBQUN4QyxhQUFhLCtCQUErQixHQUFHLEtBQUs7QUFDcEQscUNBQXFDLGNBQWM7QUFDbkQ7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpRUFBZSxnQkFBZ0IsRUFBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3dlYXRoZXItYXBwLy4vc3JjL2NvbXBvbmVudHMvc2NyZWVuQ29udHJvbGxlci5qcz9kMDYzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vc2NyZWVuIGNvbnRyb2xsZXIgZm9yIHJlbmRlcmluZyBhbGwgRE9NIHJlbGF0ZWQgZWxlbWVudHNcblxuY29uc3Qgc2NyZWVuQ29udHJvbGxlciA9ICgpID0+IHtcbiAgLy9ET00gZWxlbWVudHNcbiAgY29uc3QgY2l0eU5hbWVFbGVtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjaXR5XCIpO1xuICBjb25zdCB0ZW1wRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidGVtcFwiKTtcbiAgY29uc3QgZmVlbHNMaWtlVGVtcEVsZW1lbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImZlZWxzLWxpa2UtdGVtcFwiKTtcbiAgY29uc3QgdG9nZ2xlRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidG9nZ2xlLWJ1dHRvblwiKTtcbiAgY29uc3QgaHVtaWRpdHlFbGVtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJodW1pZGl0eVwiKTtcbiAgY29uc3QgY29uZGl0aW9uRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiY29uZGl0aW9uXCIpO1xuICBjb25zdCBsb2FkaW5nRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibG9hZGluZ1wiKTtcbiAgY29uc3QgZXJyb3JFbGVtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJlcnJvclwiKTtcbiAgY29uc3QgZ2lmRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiY29uZGl0aW9uLWdpZlwiKTtcblxuICAvLyBmdW5jdGlvbiB0byBjbGVhciBwcmV2aW91cyBkYXRhXG4gIGZ1bmN0aW9uIGNsZWFyRGlzcGxheSgpIHtcbiAgICBjaXR5TmFtZUVsZW1lbnQudGV4dENvbnRlbnQgPSBcIlwiO1xuICAgIHRlbXBFbGVtZW50LnRleHRDb250ZW50ID0gXCJcIjtcbiAgICBmZWVsc0xpa2VUZW1wRWxlbWVudC50ZXh0Q29udGVudCA9IFwiXCI7XG4gICAgaHVtaWRpdHlFbGVtZW50LnRleHRDb250ZW50ID0gXCJcIjtcbiAgICBjb25kaXRpb25FbGVtZW50LnRleHRDb250ZW50ID0gXCJcIjtcbiAgICBlcnJvckVsZW1lbnQudGV4dENvbnRlbnQgPSBcIlwiO1xuICAgIGdpZkVsZW1lbnQuc3JjID0gXCJcIjsgLy9jbGVhciBnaWZcbiAgfVxuXG4gIC8vcmVuZGVyZXJcbiAgY29uc3QgcmVuZGVyV2VhdGhlciA9IChkYXRhLCB1bml0KSA9PiB7XG4gICAgLy9yZW5kZXIgbmV3IGRhdGFcbiAgICBjaXR5TmFtZUVsZW1lbnQudGV4dENvbnRlbnQgPSBkYXRhLnJlc29sdmVkQWRkcmVzcztcbiAgICB0ZW1wRWxlbWVudC50ZXh0Q29udGVudCA9XG4gICAgICB1bml0ID09PSBcIkNcIlxuICAgICAgICA/IGAke2RhdGEudGVtcH3CsCR7dW5pdH1gXG4gICAgICAgIDogYCR7ZGF0YS50ZW1wSW5GYWhyZW5oZWl0fcKwJHt1bml0fWA7XG4gICAgZmVlbHNMaWtlVGVtcEVsZW1lbnQudGV4dENvbnRlbnQgPVxuICAgICAgdW5pdCA9PT0gXCJDXCJcbiAgICAgICAgPyBgJHtkYXRhLmZlZWxzTGlrZVRlbXB9wrAke3VuaXR9YFxuICAgICAgICA6IGAke2RhdGEuZmVlbHNMaWtlVGVtcEluRmFocmVuaGVpdH3CsCR7dW5pdH1gO1xuICAgIGh1bWlkaXR5RWxlbWVudC50ZXh0Q29udGVudCA9IGAke2RhdGEuaHVtaWRpdHl9JWA7XG4gICAgY29uZGl0aW9uRWxlbWVudC50ZXh0Q29udGVudCA9IGRhdGEuY29uZGl0aW9uO1xuICB9O1xuXG4gIC8vdG9nZ2xlciBsb2FkaW5nIHN0YXRlXG4gIGNvbnN0IHRvZ2dsZUxvYWRpbmcgPSAoaXNMb2FkaW5nKSA9PiB7XG4gICAgbG9hZGluZ0VsZW1lbnQuY2xhc3NMaXN0LnRvZ2dsZShcImhpZGRlblwiLCAhaXNMb2FkaW5nKTtcbiAgfTtcblxuICAvL3Nob3cgZXJyb3IgbWVzc2FnZVxuICBjb25zdCBzaG93RXJyb3IgPSAoZXJyb3IpID0+IHtcbiAgICBlcnJvckVsZW1lbnQudGV4dENvbnRlbnQgPSBlcnJvci5tZXNzYWdlO1xuICB9O1xuXG4gIC8vcmVuZGVyIGdpZlxuICBjb25zdCByZW5kZXJHaWYgPSAodXJsKSA9PiAoZ2lmRWxlbWVudC5zcmMgPSB1cmwpO1xuXG4gIHJldHVybiB7XG4gICAgY2xlYXJEaXNwbGF5LFxuICAgIHJlbmRlcldlYXRoZXIsXG4gICAgdG9nZ2xlTG9hZGluZyxcbiAgICBzaG93RXJyb3IsXG4gICAgcmVuZGVyR2lmLFxuICB9O1xufTtcbmV4cG9ydCBkZWZhdWx0IHNjcmVlbkNvbnRyb2xsZXI7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/components/screenController.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _components_api_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components/api.js */ \"./src/components/api.js\");\n/* harmony import */ var _components_dataController_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/dataController.js */ \"./src/components/dataController.js\");\n/* harmony import */ var _components_screenController_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/screenController.js */ \"./src/components/screenController.js\");\n/* harmony import */ var _assets_default_weather_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./assets/default-weather.jpg */ \"./src/assets/default-weather.jpg\");\n// import modules, initialize and handle event listeners\n\n\n\n\n\n\n// initialize the screen controller and unit\nconst screen = (0,_components_screenController_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\nlet currentUnit = \"C\";\nlet cachedWeatherData = null; // cache the last fetched weather data\n\n//form submit handler\nconst form = document.getElementById(\"weather-form\");\nform.addEventListener(\"submit\", async (event) => {\n  event.preventDefault();\n  const locationInput = document.getElementById(\"location-input\").value.trim();\n  screen.clearDisplay();\n  screen.toggleLoading(true);\n  try {\n    const rawData = await (0,_components_api_js__WEBPACK_IMPORTED_MODULE_0__.fetchWeather)(locationInput, currentUnit);\n    const data = (0,_components_dataController_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(rawData);\n    cachedWeatherData = data; // cache the fetched weather data\n    screen.renderWeather(cachedWeatherData, currentUnit);\n    const gifRawData = await (0,_components_api_js__WEBPACK_IMPORTED_MODULE_0__.fetchWeatherGiphy)(cachedWeatherData.condition);\n    const gifUrl = gifRawData?.data?.images?.original?.url;\n    if (gifUrl) {\n      screen.renderGif(gifUrl);\n    } // render gif if available\n    else {\n      screen.renderGif(_assets_default_weather_jpg__WEBPACK_IMPORTED_MODULE_3__); // render default gif if no gif is available\n    }\n  } catch (error) {\n    screen.showError(error); // show error message\n  } finally {\n    screen.toggleLoading(false);\n  }\n});\n\n//toggle button for unit change\nconst toggleButton = document.getElementById(\"toggle-button\");\ntoggleButton.addEventListener(\"click\", () => {\n  if (currentUnit === \"C\") {\n    currentUnit = \"F\";\n  } else {\n    currentUnit = \"C\";\n  }\n  if (cachedWeatherData) {\n    screen.renderWeather(cachedWeatherData, currentUnit);\n  } else {\n    return;\n  } // do nothing if no cached data is available\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQTs7QUFFc0U7QUFDTjtBQUNBO0FBQ0g7O0FBRTdEO0FBQ0EsZUFBZSwyRUFBZ0I7QUFDL0I7QUFDQSw4QkFBOEI7O0FBRTlCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSwwQkFBMEIsZ0VBQVk7QUFDdEMsaUJBQWlCLHlFQUFrQjtBQUNuQyw4QkFBOEI7QUFDOUI7QUFDQSw2QkFBNkIscUVBQWlCO0FBQzlDO0FBQ0E7QUFDQTtBQUNBLE1BQU07QUFDTjtBQUNBLHVCQUF1Qix3REFBaUIsR0FBRztBQUMzQztBQUNBLElBQUk7QUFDSiw2QkFBNkI7QUFDN0IsSUFBSTtBQUNKO0FBQ0E7QUFDQSxDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQSxJQUFJO0FBQ0osQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3dlYXRoZXItYXBwLy4vc3JjL2luZGV4LmpzP2ZiZjEiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gaW1wb3J0IG1vZHVsZXMsIGluaXRpYWxpemUgYW5kIGhhbmRsZSBldmVudCBsaXN0ZW5lcnNcblxuaW1wb3J0IHsgZmV0Y2hXZWF0aGVyLCBmZXRjaFdlYXRoZXJHaXBoeSB9IGZyb20gXCIuL2NvbXBvbmVudHMvYXBpLmpzXCI7XG5pbXBvcnQgcHJvY2Vzc1dlYXRoZXJEYXRhIGZyb20gXCIuL2NvbXBvbmVudHMvZGF0YUNvbnRyb2xsZXIuanNcIjtcbmltcG9ydCBzY3JlZW5Db250cm9sbGVyIGZyb20gXCIuL2NvbXBvbmVudHMvc2NyZWVuQ29udHJvbGxlci5qc1wiO1xuaW1wb3J0IGRlZmF1bHRXZWF0aGVySW1nIGZyb20gXCIuL2Fzc2V0cy9kZWZhdWx0LXdlYXRoZXIuanBnXCI7XG5cbi8vIGluaXRpYWxpemUgdGhlIHNjcmVlbiBjb250cm9sbGVyIGFuZCB1bml0XG5jb25zdCBzY3JlZW4gPSBzY3JlZW5Db250cm9sbGVyKCk7XG5sZXQgY3VycmVudFVuaXQgPSBcIkNcIjtcbmxldCBjYWNoZWRXZWF0aGVyRGF0YSA9IG51bGw7IC8vIGNhY2hlIHRoZSBsYXN0IGZldGNoZWQgd2VhdGhlciBkYXRhXG5cbi8vZm9ybSBzdWJtaXQgaGFuZGxlclxuY29uc3QgZm9ybSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwid2VhdGhlci1mb3JtXCIpO1xuZm9ybS5hZGRFdmVudExpc3RlbmVyKFwic3VibWl0XCIsIGFzeW5jIChldmVudCkgPT4ge1xuICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICBjb25zdCBsb2NhdGlvbklucHV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJsb2NhdGlvbi1pbnB1dFwiKS52YWx1ZS50cmltKCk7XG4gIHNjcmVlbi5jbGVhckRpc3BsYXkoKTtcbiAgc2NyZWVuLnRvZ2dsZUxvYWRpbmcodHJ1ZSk7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3RGF0YSA9IGF3YWl0IGZldGNoV2VhdGhlcihsb2NhdGlvbklucHV0LCBjdXJyZW50VW5pdCk7XG4gICAgY29uc3QgZGF0YSA9IHByb2Nlc3NXZWF0aGVyRGF0YShyYXdEYXRhKTtcbiAgICBjYWNoZWRXZWF0aGVyRGF0YSA9IGRhdGE7IC8vIGNhY2hlIHRoZSBmZXRjaGVkIHdlYXRoZXIgZGF0YVxuICAgIHNjcmVlbi5yZW5kZXJXZWF0aGVyKGNhY2hlZFdlYXRoZXJEYXRhLCBjdXJyZW50VW5pdCk7XG4gICAgY29uc3QgZ2lmUmF3RGF0YSA9IGF3YWl0IGZldGNoV2VhdGhlckdpcGh5KGNhY2hlZFdlYXRoZXJEYXRhLmNvbmRpdGlvbik7XG4gICAgY29uc3QgZ2lmVXJsID0gZ2lmUmF3RGF0YT8uZGF0YT8uaW1hZ2VzPy5vcmlnaW5hbD8udXJsO1xuICAgIGlmIChnaWZVcmwpIHtcbiAgICAgIHNjcmVlbi5yZW5kZXJHaWYoZ2lmVXJsKTtcbiAgICB9IC8vIHJlbmRlciBnaWYgaWYgYXZhaWxhYmxlXG4gICAgZWxzZSB7XG4gICAgICBzY3JlZW4ucmVuZGVyR2lmKGRlZmF1bHRXZWF0aGVySW1nKTsgLy8gcmVuZGVyIGRlZmF1bHQgZ2lmIGlmIG5vIGdpZiBpcyBhdmFpbGFibGVcbiAgICB9XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgc2NyZWVuLnNob3dFcnJvcihlcnJvcik7IC8vIHNob3cgZXJyb3IgbWVzc2FnZVxuICB9IGZpbmFsbHkge1xuICAgIHNjcmVlbi50b2dnbGVMb2FkaW5nKGZhbHNlKTtcbiAgfVxufSk7XG5cbi8vdG9nZ2xlIGJ1dHRvbiBmb3IgdW5pdCBjaGFuZ2VcbmNvbnN0IHRvZ2dsZUJ1dHRvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidG9nZ2xlLWJ1dHRvblwiKTtcbnRvZ2dsZUJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICBpZiAoY3VycmVudFVuaXQgPT09IFwiQ1wiKSB7XG4gICAgY3VycmVudFVuaXQgPSBcIkZcIjtcbiAgfSBlbHNlIHtcbiAgICBjdXJyZW50VW5pdCA9IFwiQ1wiO1xuICB9XG4gIGlmIChjYWNoZWRXZWF0aGVyRGF0YSkge1xuICAgIHNjcmVlbi5yZW5kZXJXZWF0aGVyKGNhY2hlZFdlYXRoZXJEYXRhLCBjdXJyZW50VW5pdCk7XG4gIH0gZWxzZSB7XG4gICAgcmV0dXJuO1xuICB9IC8vIGRvIG5vdGhpbmcgaWYgbm8gY2FjaGVkIGRhdGEgaXMgYXZhaWxhYmxlXG59KTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		const document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript?.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					let i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;