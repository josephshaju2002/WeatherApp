import React, { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState([]);

  const getWeather = async () => {
    if (city.trim() === "") {
      alert("Please Enter a City");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=f51cfe99809e847c87c54e45304df891`
      );
      const data = await response.json();

      // ✅ API returns cod as a number (200 for success)
      if (data.cod !== 200) {
        alert("No City Found");
        return;
      }

      setWeatherData([
        {
          name: data.name,
          temp: (data.main.temp - 273.15).toFixed(2),
          weather: data.weather[0].description,
          humidity: data.main.humidity,
        },
      ]);
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("Something went wrong");
    }

    setCity("");
  };

  return (
    <div id="main" className="">
      <h1 className="text-center p-4 text-black fw-bold">WEATHER</h1>
      <div className="container">
        <div className="mb-3 d-flex">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter City"
            className="form-control me-2"
          />
          <button onClick={getWeather} className="btn btn-primary">
            Search
          </button>
        </div>
  
        <table className="table table-bordered text-center">
          <thead>
            <tr>
              <th>City</th>
              <th>Temperature (°C)</th>
              <th>Weather</th>
              <th>Humidity (%)</th>
            </tr>
          </thead>
          <tbody>
            {weatherData.map((item, index) => (
              <tr key={index}>
                <td className="fw-bold text-primary">{item.name}</td>
                <td>{item.temp}</td>
                <td>{item.weather}</td>
                <td>{item.humidity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Weather;
