import React, { useState } from 'react'
import cloud from './cloud.png';
 import clear from './clear.png';
 import empty from './404.png';
import rain from './rain.png';
import snow from './snow.png';
import mist from './mist.png';
import weatherimg from './weather.jpg'
import humidityimg from './humidity.png'

import { CiSearch } from "react-icons/ci";
import './Weather.css'

const Weather = () => {
    const[city, setCity] = useState("");
    const[data, setData] = useState(null);

    const API_Key = '09a573d30f6b847e5575246a6f5cdfea'
     async function getweather(e) {
          e.preventDefault(); 
          if (!city) {
      alert("Enter city name");
          return; 
          }
                    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}`
    const response = await fetch (url);
    const json = await response.json();
    console.log(json);
    setData(json);
   
     }

   
    

      let weatherIcon = "";
      if(data && data.weather){
        switch (data.weather[0].main){
        case "Clouds":
        weatherIcon = cloud;
        break;
        case "Rain":
        weatherIcon = rain;
        break;
        case "Clear":
        weatherIcon = clear;
        break;
        case "Snow":
        weatherIcon = snow;
        break;
        default:
          weatherIcon = empty;
         }
      }
        

    
  return (
    <div className='container'>
         <h1>Weather App</h1>
     <div className="main">
      <form className='search-box' onSubmit={getweather}>
        <input onChange={(e)=> setCity(e.target.value)} type="text" placeholder='Search Weather'  />
        <button type="submit"><CiSearch /></button>
        
</form>
        <div className="naming">
{data && (
   <>
   <img src={weatherIcon} alt="" />
         <p className='degree'>{(data.main.temp - 273.15).toFixed(0)}°C </p> 
       <p className='degree-celcius'>{data.weather[0].description}</p>
       </>
       )}

     </div>

      <div className="humidity-wind">
         <div className="humidty">
            {data && (
<>
          
            
            <p className='percent'> <img src={humidityimg} alt="" />{data.main.humidity}%</p>
            <p className='percent-name'>humdity</p>
            
        </>
              )}
        </div> 

         <div className="wind">
            {data &&(
<>
            
            <p className='speed'><img src={mist} alt="" /><span>{data.wind.speed} km/h</span></p>
            <p className='speed-name'>wind speed</p>
            </>
            )}
        </div>
        
                
     </div>
     </div>
     

    </div>
  )
}

export default Weather