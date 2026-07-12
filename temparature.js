const temperature = document.getElementById("temperature");
const unit = document.getElementById("unit");
const button = document.getElementById("convertBtn");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");

const error = document.getElementById("error");

button.addEventListener("click", convertTemperature);

temperature.addEventListener("input", function(){

    if(temperature.value.trim()==="")
    {
        error.innerHTML="";
        return;
    }

    if(isNaN(temperature.value))
    {
        error.innerHTML="Please enter a valid numeric value.";
    }
    else
    {
        error.innerHTML="";
    }

});

function convertTemperature(){

    let value = temperature.value.trim();

    if(value==="")
    {
        error.innerHTML="Temperature is required.";
        return;
    }

    if(isNaN(value))
    {
        error.innerHTML="Only numeric values are allowed.";
        return;
    }

    value = Number(value);

    let celsius, fahrenheit, kelvin;

    if(unit.value==="celsius")
    {
        celsius = value;
        fahrenheit = (value*9/5)+32;
        kelvin = value + 273.15;
    }

    else if(unit.value==="fahrenheit")
    {
        celsius = (value-32)*5/9;
        fahrenheit = value;
        kelvin = celsius + 273.15;
    }

    else
    {
        celsius = value - 273.15;
        fahrenheit = (celsius*9/5)+32;
        kelvin = value;
    }

    // Absolute Zero Validation

    if(celsius < -273.15)
    {
        error.innerHTML="Temperature cannot be below Absolute Zero (-273.15°C).";

        celsiusResult.innerHTML="--";
        fahrenheitResult.innerHTML="--";
        kelvinResult.innerHTML="--";

        return;
    }

    error.innerHTML="";

    celsiusResult.innerHTML = celsius.toFixed(2)+" °C";
    fahrenheitResult.innerHTML = fahrenheit.toFixed(2)+" °F";
    kelvinResult.innerHTML = kelvin.toFixed(2)+" K";

}