import axios from "axios"
import { useState, useEffect } from "react"
import "./styles/App.css"

function App() {

  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])
  const [darkMode, setDarkMode] = useState(true)
  const [forecast, setForecast] = useState([])

  const getWeatherByCity = async (cityName) => {

    try {

      setLoading(true)

      const apiKey = "f3de423c907dc4d088e193aa6ad619c9"

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
      )

      setWeather(response.data)

      const forecastResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric`
      )

      setForecast(forecastResponse.data.list.slice(0,5))

      setLoading(false)

    }

    catch(error){

      console.log(error)

      setLoading(false)

    }

  }



  const getWeather = async () => {

    try {

      setLoading(true)

      const apiKey = "f3de423c907dc4d088e193aa6ad619c9"

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      )

      setWeather(response.data)

      const forecastResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
      )

      setForecast(forecastResponse.data.list.slice(0,5))

      setHistory([...history, response.data.name])

      setCity("")

      setLoading(false)

    }

    catch(error){

      console.log(error)

      setLoading(false)

      alert("City not found")

    }

  }

  const today = new Date()
  const date = today.toDateString()

  const getCurrentLocationWeather = () => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        try {

          setLoading(true)

          const lat = position.coords.latitude
          const lon = position.coords.longitude

          const apiKey = "f3de423c907dc4d088e193aa6ad619c9"

          const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
          )

          setWeather(response.data)

          const forecastResponse = await axios.get(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
          )

          setForecast(forecastResponse.data.list.slice(0,5))

          setLoading(false)

        }

        catch(error){

          console.log(error)

          setLoading(false)

        }

      }

    )

  }

  useEffect(() => {

    getCurrentLocationWeather()

  }, [])

  const weatherEmoji = () => {

    if(weather?.weather[0].main === "Clear"){
      return "☀️"
    }

    else if(weather?.weather[0].main === "Clouds"){
      return "☁️"
    }

    else if(weather?.weather[0].main === "Rain"){
      return "🌧️"
    }

    else if(weather?.weather[0].main === "Snow"){
      return "❄️"
    }

    else{
      return "🌍"
    }

  }

  return (

    <div
      className={`app ${darkMode ? "dark" : "light"} ${
        weather?.weather[0].main === "Clear"
          ? "clear"
          : weather?.weather[0].main === "Rain"
          ? "rain"
          : weather?.weather[0].main === "Clouds"
          ? "clouds"
          : ""
      }`}
    >

      <div className="weather-card">

        <h1 className="title">
          Weather App
        </h1>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <p className="date">{date}</p>

        <div className="search-box">

          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if(e.key === "Enter"){
                getWeather()
              }
            }}
          />

          <button onClick={getWeather}>
            Search
          </button>

          <button
            className="location-btn"
            onClick={getCurrentLocationWeather}
          >
            Use My Location
          </button>

        </div>

        {loading && <h2>Loading...</h2>}

        <div className="history">

          {history.map((item,index)=>(

            <span
              key={index}
              onClick={() => {
                setCity(item)
                getWeatherByCity(item)
              }}
            >
              {item}
            </span>

          ))}

        </div>

        {weather && (

          <>

            {forecast.length > 0 && (

              <div className="forecast">

                {forecast.map((item,index)=>(

                  <div className="forecast-card" key={index}>

                    <p>{item.main.temp}°C</p>

                    <img
                      src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                      alt="forecast icon"
                    />

                    <p>{item.weather[0].main}</p>

                  </div>

                ))}

              </div>

            )}

            <div className="weather-info">

              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
              />

              <h2>
                {weatherEmoji()} {weather.name}
              </h2>

              <h1>{weather.main.temp}°C</h1>

              <p>{weather.weather[0].main}</p>

              <div className="details">

                <div className="detail-box">
                  <h3>Humidity</h3>
                  <p>{weather.main.humidity}%</p>
                </div>

                <div className="detail-box">
                  <h3>Wind</h3>
                  <p>{weather.wind.speed} km/h</p>
                </div>

                <div className="detail-box">
                  <h3>Feels Like</h3>
                  <p>{weather.main.feels_like}°C</p>
                </div>

              </div>

            </div>

          </>

        )}

      </div>

    </div>

  )

}

export default App