const form = $("form");
const history = $("#result-history");
const temp = $("template");
const warning = $(".warning");
let historyData = [];

form.on("submit", function (event) {
  event.preventDefault();
  const data = new URLSearchParams($(this).serialize());
  const currentData = Object.fromEntries(data);

  currentData.celcius = Number(currentData.celcius);
  if (isNaN(currentData.celcius)) {
    warning.removeClass("hide");
    this.reset();
    return;
  }

  currentData.reamur = (currentData.celcius * 4) / 5;
  currentData.fahrenheit = (currentData.celcius * 9) / 5 + 32;
  currentData.kelvin = currentData.celcius + 273.15;
  historyData.push(currentData);
  warning.addClass("hide");
  history.html("");

  historyData.forEach((element) => {
    const resultTemp = temp.contents().clone();

    resultTemp.find("#celcius").text(element.celcius);
    resultTemp.find("#reamur").text(element.reamur + " Reamur");
    resultTemp.find("#fahrenheit").text(element.fahrenheit + " Fahrenheit");
    resultTemp.find("#kelvin").text(element.kelvin + " Kelvin");
    const placeholder = $("placeholder");
    if (placeholder) placeholder.remove();
    history.prepend(resultTemp);
  });
  this.reset();
});
