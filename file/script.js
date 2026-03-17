const weatherImg = document.getElementById("weaImg")

const temp = document.getElementById('temp')
const city = document.getElementById('city')
const humidity = document.getElementById('lefttemp')
const windSpeed = document.getElementById('righttemp')
const input = document.getElementById('inp')
const btn = document.getElementById('scrBtn')


const apikey = "7c406be9ff3158a94d42bcaaae0c5fd5"
const apiurl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=`


async function checkfunction(value) {
    const respons = await fetch(apiurl+value+`&appid=${apikey}`)
    let data = await respons.json();
    console.log(data)

   if(data.weather[0].main == "Clear") {
        weatherImg.src = "/Weather-App/images/clear.png"
   }
   else if(data.weather[0].main == "Clouds") {
        weatherImg.src = "/Weather-App/images/clouds.png"
   }
   else if(data.weather[0].main == "Drizzle") {
        weatherImg.src = "/Weather-App/images/drizzle.png"
   }
   else if(data.weather[0].main == "Mist") {
        weatherImg.src = "/Weather-App/images/mist.png"
   }
   else if(data.weather[0].main == "Rain") {
        weatherImg.src = "/Weather-App/images/rain.png"
   }
   else if(data.weather[0].main == "Snow") {
        weatherImg.src = "/Weather-App/images/snow.png"
   }
   else{
    weatherImg.src = "/Weather-App/images/clouds.png"
   }
   
    city.innerHTML = data.name;
    temp.innerHTML = Math.round(data.main.temp)  + " °C";
    humidity.innerHTML = data.main.humidity +"%";
    windSpeed.innerHTML = data.wind.speed +" km/h"
   
}

btn.addEventListener("click", () => {
    let value = input.value.trim();
    checkfunction(value);
})
