import { createSlice , createAsyncThunk} from "@reduxjs/toolkit";

const API_Key = '94c50958a5485576467c5c609ac746af'

const FetchWeather = createAsyncThunk('weather/weatherFetch', async (city) => {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}&units=metric`);
    const data = await response.json();
    return data;
}
);

const WeatherSlice = createSlice({
    name: 'weather',
    initialState: {
        weatherData:{},
        isLoading:false,
        error:null,
    },
    extraReducers: (builder) => {
        builder.addCase(FetchWeather.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        }),
        builder.addCase(FetchWeather.fulfilled, (state,action) => {
            state.isLoading = false;
            state.weatherData = action.payload;
        }),
        builder.addCase(FetchWeather.rejected, (state,action) => {
            state.isLoading = false;
            state.error = action.error.message;
        })
    }
})

export { FetchWeather };
export default WeatherSlice.reducer;