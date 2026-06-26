const API_KEY = "3f95891ff71055555e76ebadf93bfXXXX"; // Replace with your OpenWeatherMap API key 
 export const getWeather = async (city) => {
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
 }