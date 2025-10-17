import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { API } from "../../api/api";

export const getCity = createAsyncThunk("getCity", async (cityName: string) => {
  const response = await API.getWeather(cityName);

  return response.data;
});

// type CityState ={
//     cityName : Array<ICity>
// }

const initialState = {
  cityName: null as any,
};

export const getWeathers = createSlice({
  name: "getWeathers",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(getCity.fulfilled, (state, action: PayloadAction) => {
      state.cityName = action.payload;
    });
  },
});

export default getWeathers.reducer;
