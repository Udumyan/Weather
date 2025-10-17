import axios from "axios";

const apiKey = "11ad9201955d6743efc17a3e4c16d5ca";

const instance = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5/",
});

export const API = {
  getWeather(cityName: string) {
    return instance.get(`weather?q=${cityName}&units=metric&appid=${apiKey}`);
  },
};

