import React, { use } from "react";
import "./input.css";
import { useDispatch } from "react-redux";
import { FetchWeather } from "./Store/WeatherSlice";

const Input = () => {
  const [city, setCity] = React.useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    if (city.trim() === "") {
        e.preventDefault();
      alert("Please enter a city name");
    } else {
      e.preventDefault();
      dispatch(FetchWeather(city));
      setCity("");
    }
  };

  const handleChange = (e) => {
    setCity(e.target.value);
  };

  return (
    <div>
      <form className="weather-form">
        <input
          onChange={handleChange}
          className="weather-input"
          type="text"
          placeholder="Enter city name"
        />
        <button onClick={handleSubmit} className="weather-button" type="submit">
          Get Weather
        </button>
      </form>
    </div>
  );
};

export default Input;
