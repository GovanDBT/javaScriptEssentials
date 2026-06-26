function showWeatherDetails(event) {
    // prevents default behavior of an event like a form submission
    event.preventDefault();

    const city = document.getElementById('city').value;
    const apiKey = '5b715cfb0fd15943253c684910e4b26e';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const weatherInfo = document.getElementById('weatherInfo');
    
    // fetch weather details from service
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            weatherInfo.innerHTML = `<h2>Weather in ${data.name}</h2>
                                    <p>Temperature: ${data.main.temp} &#8451;</p>
                                    <p>Weather: ${data.weather[0].description}</p>`
        })
        .catch(error => {
            console.error('Error fetching weather: ', error);
            weatherInfo.innerHTML = `<p>Failed to fetch weather. Please try again.</p>`;
        });
}

// submit button event
document.getElementById('weatherForm').addEventListener('submit', showWeatherDetails);

