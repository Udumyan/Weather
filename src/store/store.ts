import { configureStore } from "@reduxjs/toolkit";
import getWeathers from "./slices/weatherSlice";

const store = configureStore({
  reducer: { weatherData: getWeathers },
});

export default store;
