let var1 = document.querySelector("#display-coordinates")
location = (23.025, 72.564)

params = {
  latitude: 18.67916,
  longitude: 78.10324
}

url = `https://api.open-meteo.com/v1/forecast?latitude=${params.latitude}&longitude=${param.longitude}`;

async function getWeather(){
  let response = await fetch(url);
  let data = await response.json();

  var1.textContent = data
}