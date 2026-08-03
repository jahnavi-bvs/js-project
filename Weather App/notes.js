const apiKey = "953d18e0cf6919c373e6b70020c44f18";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchButton = document.querySelector(".search button");
const WeatherIcon = document.querySelector(".Weather-Icon");
//Get the elements from the dom.

//async function - there might be some delay in fetching the data from the api.
async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
  var data = await response.json();

  //fetch() - Sends a request to the weather server.
  //await - waits for the response from the server before moving on to the next line of code.
  //response.json() - converts the response from the server(JSON format) - into a Js object.

  console.log(data);

  //Update the DOM elements with the data from the API.

  document.querySelector(".city").innerText = data.name;
  document.querySelector(".temp").innerText = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerText = data.main.humidity + "%";
  document.querySelector(".wind").innerText = data.wind.speed + " km/h";

  if (data.weather[0].main == "Clouds") {
    WeatherIcon.src = "images/cloud.png";
  } else if (data.weather[0].main == "Clear") {
    WeatherIcon.src = "images/clear.png";
  } else if (data.weather[0].main == "Rain") {
    WeatherIcon.src = "images/rain.png";
  } else if (data.weather[0].main == "Drizzle") {
    WeatherIcon.src = "images/drizzle.png";
  } else if (data.weather[0].main == "Mist") {
    WeatherIcon.src = "images/mist.png";
  }
}

searchButton.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
