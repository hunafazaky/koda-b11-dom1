const form = document.querySelector("form");
const history = document.querySelector("#result-history");
const temp = document.querySelector("template");
const warning = document.querySelector(".warning");
let historyData = [];

function convertTemperature() {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(event.target.celcius.value);
    const data = new FormData(event.target);
    const currentData = Object.fromEntries(data);

    currentData.celcius = Number(currentData.celcius);
    if (isNaN(currentData.celcius)) {
      warning.classList.remove("hide");
      event.target.reset();
      return;
    }
    currentData.reamur = (currentData.celcius * 4) / 5;
    currentData.fahrenheit = (currentData.celcius * 9) / 5 + 32;
    currentData.kelvin = currentData.celcius + 273.15;
    historyData.push(currentData);
    warning.classList.add("hide");

    history.innerHTML = "";
    historyData.forEach((element) => {
      const resultTemp = temp.content.cloneNode(true);
      resultTemp.getElementById("celcius").textContent =
        element.celcius + " Celcius";
      resultTemp.getElementById("reamur").textContent =
        element.reamur + " Reamur";
      resultTemp.getElementById("fahrenheit").textContent =
        element.fahrenheit + " Fahrenheit";
      resultTemp.getElementById("kelvin").textContent =
        element.kelvin + " Kelvin";
      const placeholder = document.getElementById("placeholder");
      if (placeholder) placeholder.remove();

      history.prepend(resultTemp);
    });

    event.target.reset();
  });
}

convertTemperature();
