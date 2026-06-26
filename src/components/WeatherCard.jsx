const WeatherCard = ({ data }) => {
    return(
        <div className="weather-box">
            <h2>{data.name}</h2>
            <p>{data.main.temp}</p>
            <p>{data.weather[0].description}</p>
        </div>
    )

}

export default WeatherCard;