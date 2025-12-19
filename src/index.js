// Отримати список користувачів з GitHub API Опис:
// Використайте публічне API GitHub для отримання списку користувачів.
// Зробіть GET-запит за адресою https://api.github.com/users та перегляньте отримані дані щодо користувачів.
fetch("https://api.github.com/users")
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
    createUserList(data);
  });

function createUserList(data) {
  const usersList = document.querySelector("#users");

  const newUsers = data
    .map(
      (user) => `
    <li>
      <h2>${user.login}</h2>
      <p>${user.id}</p>
      <img src="${user.avatar_url}">
    </li>
  `
    )
    .join("");

  usersList.innerHTML = newUsers;
}


// Отримати погоду за допомогою OpenWeatherMap API
// Опис: Використайте публічне API OpenWeatherMap для отримання поточної погоди.
// Зробіть GET-запит за адресою https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}
// де {city} - назва міста, а {API_KEY} - ваш ключ API OpenWeatherMap. Перегляньте отримані дані щодо погоди.
fetch(
  "https://api.openweathermap.org/data/2.5/weather?q=London,uk&appid=647a0a925e9277ce41635de7422c7ee4&units=metric"
)
  .then((res) => res.json())
  .then((data) => {
    createWeather(data);
  })
  .catch((err) => console.log(err));

function createWeather(data) {
  const weatherList = document.querySelector("#weather");

  const weatherHTML = `
    <li>
      <h2>City: ${data.name}</h2>
      <p><span>Temperature</span>: ${data.main.temp} °F</p>
      <p><span>Weather</span>: ${data.weather[0].description}</p>
      <p><span>Wind</span>: ${data.wind.speed} м/с</p>
    </li>
  `;

  weatherList.innerHTML = weatherHTML;
}
