//DOM elementen
const celsiusElem = document.getElementById("celsius");
const fahrenheitElem = document.getElementById("fahrenheit");
const kelvinElem = document.getElementById("kelvin");

//formules:
//  F = C × 9/5 + 32
//  C = (F - 32) × 5/9
//  K = C + 273.15

//de gebruiker typt in het Celsius vak
function celsiusToFahrenheit() {
  if (celsiusElem.value === "") return clearAll();

  const celsius = Number(celsiusElem.value);
  const fahrenheit = (celsius * 9) / 5 + 32;

  fahrenheitElem.value = round(fahrenheit);
  showKelvin(celsius);
}

//de gebruiker typt in het Fahrenheit vak
function fahrenheitToCelsius() {
  if (fahrenheitElem.value === "") return clearAll();

  const fahrenheit = Number(celsiusElem.value);
  const celsius = ((fahrenheit - 32) * 5) / 9;

  celsiusElem.value = round(celsius);
  showKelvin(celsius);
}

function showKelvin(celsius) {
  kelvinElem.innerText = `${round(celsius + 273.15)} K`;
}

//afronden op 1 decimaal
function round(value) {
  return Math.round(value * 10) / 10;
}

function clearAll() {
  celsiusElem.value = "";
  fahrenheitElem.value = "";
  kelvinElem.innerText = "-";
}

celsiusElem.addEventListener("input", celsiusToFahrenheit);
fahrenheitElem.addEventListener("input", fahrenheitToCelsius);
