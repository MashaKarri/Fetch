fetch("https://api.github.com/users").then(e=>e.json()).then(e=>{var n;console.log(e),n=e,document.querySelector("#users").innerHTML=n.map(e=>`
    <li>
      <h2>${e.login}</h2>
      <p>${e.id}</p>
      <img src="${e.avatar_url}">
    </li>
  `).join("")}),fetch("https://api.openweathermap.org/data/2.5/weather?q=London,uk&appid=647a0a925e9277ce41635de7422c7ee4&units=metric").then(e=>e.json()).then(e=>{var n;n=e,document.querySelector("#weather").innerHTML=`
    <li>
      <h2>City: ${n.name}</h2>
      <p><span>Temperature</span>: ${n.main.temp} \xb0F</p>
      <p><span>Weather</span>: ${n.weather[0].description}</p>
      <p><span>Wind</span>: ${n.wind.speed} \u{43C}/\u{441}</p>
    </li>
  `}).catch(e=>console.log(e));
//# sourceMappingURL=Fetch.04e027a1.js.map
