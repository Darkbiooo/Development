const button_search = document.getElementById("Btn");
const button = document.getElementById("Currentloc");
const input = document.getElementById("City");

const cityname = document.getElementById("Cityname");
const time = document.getElementById("currenttime");
const temp = document.getElementById("currentTemp");

// async function getData(lat, long) {
//   const promise = await fetch(
//     `http://api.weatherapi.com/v1/current.json?key=2b6718d80ec447f9a5e50435250609&q=${lat},${long}&aqi=no`
//   );
//   return await promise.json();
// }

// async function gotLocation(position) {
//   const result = await getData(
//     position.coords.latitude,
//     position.coords.longitude
//   );
//   console.log(result);
// }

// function error() {
//   console.log("error");
// }
// button.addEventListener("click", () => {
//   navigator.geolocation.getCurrentPosition(gotLocation, error);
//   cityname.innerText = `${position.location.name},${position.location.region}-${position.location.country}`;
//   time.innerText = `Local Time: ${position.location.localtime}`;
//   temp.innerText = `Temperrature in Celsius: ${position.current.temp_c} and in Fahrenheit: ${position.current.temp_f}`;
// });
async function getData(cityname) {
  const promise = await fetch(
    `http://api.weatherapi.com/v1/current.json?key=2b6718d80ec447f9a5e50435250609&q=${cityname}&aqi=no`
  );
  return await promise.json();
}

button_search.addEventListener("click", async () => {
  const result = await getData(input.value);
  console.log(result);
  cityname.innerText = `${result.location.name},${result.location.region}-${result.location.country}`;
  time.innerText = `Local Time: ${result.location.localtime}`;
  temp.innerText = `Temperrature in Celsius: ${result.current.temp_c} and in Fahrenheit: ${result.current.temp_f}`;
});
