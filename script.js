const form = document.querySelector("form");
const history = document.querySelector("#result-history");
const temp = document.querySelector("template");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(event.target.celcius.value);
  const defaultTemp = parseInt(event.target.celcius.value);
  const resultTemp = temp.content.cloneNode(true);
  console.log(resultTemp);
  resultTemp.getElementById("celcius").textContent = defaultTemp + " Celcius";
  resultTemp.getElementById("reamur").textContent =
    (defaultTemp * 4) / 5 + " Reamur";
  resultTemp.getElementById("fahrenheit").textContent =
    (defaultTemp * 9) / 5 + 32 + " Fahrenheit";
  resultTemp.getElementById("kelvin").textContent =
    defaultTemp + 273.15 + " Kelvin";
  event.target.celcius.value = "";
  const placeholder = document.getElementById("placeholder");
  if (placeholder) placeholder.remove();
  history.prepend(resultTemp);
});
