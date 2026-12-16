async function getWeather() {

    const city = document.getElementById("cityInput").value;

    const error = document.getElementById("error");

    if (city === "") {

        error.textContent = "Please enter a city name";

        return;
    }

    error.textContent = "";

    try {

        // Step 1: Find city coordinates

        const locationResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const locationData = await locationResponse.json();

        if (!locationData.results) {

            error.textContent = "City not found";

            return;
        }

        const latitude = locationData.results[0].latitude;
        const longitude = locationData.results[0].longitude;

        const cityName = locationData.results[0].name;

        // Step 2: Get weather

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();

        // Step 3: Display data

        document.getElementById("cityName").textContent =
            cityName;

        document.getElementById("temperature").textContent =
            weatherData.current.temperature_2m;

        document.getElementById("humidity").textContent =
            weatherData.current.relative_humidity_2m + "%";

        document.getElementById("wind").textContent =
            weatherData.current.wind_speed_10m + " km/h";

        document.getElementById("condition").textContent =
            "Current Weather";

    } catch (error) {

        document.getElementById("error").textContent =
            "Something went wrong. Please try again.";

        console.log(error);
    }
}