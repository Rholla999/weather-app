const userCityVal = document.getElementById('cityInput');
const cityEl = document.querySelector('.city');
const searchBtn = document.getElementById('searchBtn');
const formEl = document.querySelector('form');
const windEl = document.getElementById('wind');
const humidityEl = document.getElementById('humidity');
const visibilityEl = document.getElementById('visibility');
const pressureEl = document.getElementById('pressure');
const condition = document.getElementById('condition');
const temperature = document.getElementById('temperature');
const dayEl = document.getElementById('day');
const monthEl = document.getElementById('month');
const yearEl = document.getElementById('year');
const dayOfWeekEl = document.getElementById('dayOfWeek')

formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    if (userCityVal.value != '') {
        searchCity();
    }
});
 
searchBtn.addEventListener('click', searchCity)

let id = '9505fd1df737e20152fbd78cdb289b6a'; 
let url = "https://api.openweathermap.org/data/2.5/weather?units=metric&appid=" + id;

function searchCity() {
    fetch(url + '&q=' + userCityVal.value)
    .then(response => response.json())
    .then(data => {

        if (data.cod == 200) {
            cityEl.textContent = data.name;
            windEl.textContent = data.wind.speed + 'm/s'
            visibilityEl.textContent = (data.visibility/1000) + 'km';
            pressureEl.textContent = data.main.pressure + 'hpa';
            humidityEl.textContent = data.main.humidity + '%';
              temperature.textContent = Math.round(data.main.temp) + '°C';
            condition.textContent = data.weather[0].description;
          
        } else {
             cityEl.textContent = 'city not found';
            windEl.textContent = '--'
            visibilityEl.textContent = '--';
            pressureEl.textContent = '--';
         }
    })

    .catch(error => {
        console.error("Error Fetching weather report");
         cityEl.textContent = 'city not found';
        windEl.textContent = '--'
        visibilityEl.textContent = '--';
        pressureEl.textContent = '--';
    })
}
let now = new Date();
const days = ['Sunday,', 'Monday,', 'Tuesday,', 'Wednesday,', 'Thursday,', 'Friday,', 'Saturday,']

dayEl.textContent = now.getDay().toString().padStart(2, '0');
monthEl.textContent = now.getMonth().toString().padStart(2, '0');
yearEl.textContent = now.getFullYear();
dayOfWeekEl.textContent = days[now.getDay()];
