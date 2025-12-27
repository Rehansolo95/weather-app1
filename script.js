const apiKey = "39982527e65a49b25a59615b0d207"; // openweathermap.org

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const state = document.getElementById("stateInput").value.trim();
  const zip = document.getElementById("zipInput").value.trim();

  let currentUrl = "";

  if (zip !== "") {
    currentUrl = `https://api.openweathermap.org/data/2.5/weather?zip=${zip},US&appid=${apiKey}&units=imperial`;
  } else if (city !== "" && state !== "") {
    currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city},${state},US&appid=${apiKey}&units=imperial`;
  } else if (city !== ""){
    currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=imperial`;

  } else {
    alert("Please enter at least a city or a zip code");
    return;
  }

  try {
    const response = await fetch(currentUrl);

    if (!response.ok) {
      alert("Location not found. Try different city/state or zip.");
      return;
    }

    const data = await response.json();

    displayCurrentWeather(data);

    const { lat, lon } = data.coord;
    getForecast(lat, lon);
  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  }

}
function displayCurrentWeather(data) {
  const currentDiv = document.getElementById("currentWeather");

  const cityName = data.name;
  const temp = Math.round(data.main.temp);
  const description = data.weather[0].description;
  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  currentDiv.innerHTML = `
  <h2>Current Weather in ${cityName}</h2>
  <div class="current-box">
    <img src="${iconUrl}" alt="${description}">
    <div>
      <p><strong>${temp}°F</strong></p>
      <p>${description}</p>
    </div>
  </div>  
  `;
}

async function getForecast(lat, lon) {
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`;

  try {
    const response = await fetch(forecastUrl);

    if (!response.ok) {
      console.error("Forecast not available");
      return;
    }

    const forecastData = await response.json();
    displayForecast(forecastData);
  } catch (error) {
    console.error("Forecast error:", error);
  }

}

function displayForecast(forecastData) {
  const forecastDiv = document.getElementById("forecast");
  forecastDiv.innerHTML = "<h2>5-Day Forecast</h2>";

  const dailyItems = [];
  const usedDates = new Set();

  for (const item of forecastData.list) {
    const dateText = item.dt_txt.split(" ")[0];

    if (!usedDates.has(dateText)) {
      usedDates.add(dateText);
      dailyItems.push(item);
    }
    if (dailyItems.length === 5) break;
  }

  let cardsHtml = '<div class= "forecast-cards">';

  dailyItems.forEach(item => {
    const date = item.dt_text.split(" ")[0];
    const temp = Map.round(item.main.temp);
    const description = item.weather[0].description;
    const iconCode = item.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    cardsHtml += `
       <div class="forecast-card">
       <h4>z${date}</h4>
       <img scr="${iconUrl}" alt="{description}">
       <p>${temp}°F<
       <p>${description}</p>
       </div>
    `;
  });

  cardsHtml += "</div>";
  forecastDiv.innerHTML += cardsHtml;
  
}



