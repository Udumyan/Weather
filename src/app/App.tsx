import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCity } from "../store/slices/weatherSlice";
import "./App.css";
import Clock from "../components/Clock/Clock";

const App = () => {
  const [nameCity, setNameCity] = useState("");
  const dispatch = useDispatch<any>();
  const weather = useSelector((state: any) => state.weatherData.cityName);

  const Seacrch = () => {
    dispatch(getCity(nameCity));
    setNameCity("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      Seacrch();
    }
  };

  return (
    <div className="container">
      <div className="weather-card">
        <Clock />
        <input
          type="text"
          value={nameCity}
          onChange={(e) => setNameCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <h1>{weather?.name}</h1>
        <h2>{weather?.main?.temp} °C</h2>
        <button onClick={Seacrch}>Search</button>
      </div>
    </div>
  );
};

export default App;
