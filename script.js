async function GetWeather() {
  let city = document.getElementById("City").value;

  // let longitude = document.getElementById("longinput").value;
  var apiKey = "f137292aa9e858cef304c947cd976d9f";
  //var api =
  //https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey};

  //var api = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;
  var api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  try {
    var response = await fetch(api);
    var data = await response.json();

    document.getElementById("location").textContent = data.name;
    document.getElementById("temperature").textContent = data.main.temp;
  } catch {
    alert("Error in Fretching data");
  }
}
