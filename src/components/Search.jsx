import { useState } from "react";

const Search = ({ onSearch }) => {
    const[city, setCity] = useState("");

    const handleSubmit = (e) => {
        if(!city) return;
        onSearch(city);
        setCity("");
    };

    return (
        <div className="search-box">
            <input  
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) =>setCity(e.target.value)}/>

            <button onClick={handleSubmit}>Search</button>
            </div>
    )
}

export default Search;