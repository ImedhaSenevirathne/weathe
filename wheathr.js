function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "YOUR_API_KEY_HERE"; // add your API key

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temperature").innerText =
                "Temperature: " + data.main.temp + " °C";
            document.getElementById("description").innerText =
                "Weather: " + data.weather[0].description;
        })
        .catch(() => {
            alert("City not found");
        });
}
