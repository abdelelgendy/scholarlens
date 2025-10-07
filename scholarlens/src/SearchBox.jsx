import { useState, useEffect } from "react";

export default function SearchBox () {
    const [searchTerm, setSearchTerm] = useState("");
    const fetchData = (value)=>{
        fetch("https://api.openalex.org/works?search=AI&page=1&per_page=5")
        .then(Response.json())
        .then(json =>{
        console.log(json)
        })
    }
    const handleChange = (value) => {
        setSearchTerm(value)
        fetchData(value)
    }
    return(
        <div>
              <input 
              type="text" 
              placeholder="Search.." 
              value={searchTerm} 
              onChange={(e)=> handleChange(e.target.value)}
              />
        </div>

    )
}
