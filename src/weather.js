import React, { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    setError(""); // reset error
    setData(null); // reset previous data

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d536ea26495bc827d02ccda9e1188bda
&units=metric`
      );
      const json = await res.json();

      if (json.cod !== 200) {
        // if not success
        setError(json.message || "City not found ❌");
      } else {
        setData(json);
      }
    } catch (err) {
      setError("Something went wrong! 🚨");
    }
  };

  return (
    <div>
      <h2>Weather App</h2>
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
      />
      <button onClick={getWeather}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <div>
          <p>🌍 {data.name}</p>
          <p>🌡️ {data.main?.temp} °C</p>
          <p>⛅ {data.weather?.[0]?.description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
