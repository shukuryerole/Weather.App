import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";
export default function WeatherApp() {
   const [weatherInfo, setWeatherInfo] = useState({
        city: "Wonderland",
        feelslike: 19.29,
        temp: 20.05,
        tempMin: 20.05,
        tempMax: 25.05,
        humidity: 45,
        weather: "haze",
        
    });

    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);

    }
    return(
        <div style={{textAlign: "center"}}>
            <h2>Weather App by Shukur</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}