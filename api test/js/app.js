let chartInstance = null;

async function fetchData() {
    const city = document.getElementById("userInput").value;
    const weatherCard = document.getElementById("weatherCard");
    const calcCard = document.getElementById("calcCard");

    weatherCard.innerHTML = "Loading...";
    calcCard.innerHTML = "";

    let weatherData = null;
    let currencyData = null;

    // WEATHER API
    try {
        const res = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=49bc22996fea42e6b8442723260302&q=${city}`
        );
        weatherData = await res.json();
    } catch {}

    // OPTIONAL API (Currency)
    try {
        const res2 = await fetch("https://open.er-api.com/v6/latest/USD");
        currencyData = await res2.json();
    } catch {}

    // WEATHER UI
    if (weatherData?.current) {
        weatherCard.innerHTML = `
            <h3>Weather</h3>
            <p><b>City:</b> ${weatherData.location.name}</p>
            <p><b>Temp:</b> ${weatherData.current.temp_c} °C</p>
            <p><b>Humidity:</b> ${weatherData.current.humidity}%</p>
        `;
    }

    // CALCULATION VISUAL
    if (weatherData?.current?.temp_c && currencyData?.rates?.INR) {
        const temp = weatherData.current.temp_c;
        const rate = currencyData.rates.INR;
        const final = temp * rate;

        calcCard.innerHTML = `
            <h3>Calculation</h3>
            <p>${temp} (Temp)</p>
            <p>×</p>
            <p>${rate} (USD→INR)</p>
            <hr>
            <p><b>Result:</b> ${final.toFixed(2)}</p>
        `;

        drawChart(temp, rate, final);
    } else {
        calcCard.innerHTML = `
            <h3>Calculation</h3>
            <p>Waiting for sufficient data</p>
        `;
    }
}

function drawChart(temp, rate, result) {
    const ctx = document.getElementById("chart").getContext("2d");

    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Temperature", "Exchange Rate", "Final Value"],
            datasets: [{
                label: "Data Visualization",
                data: [temp, rate, result],
                backgroundColor: ["#ff6384", "#36a2eb", "#4caf50"]
            }]
        }
    });
}
