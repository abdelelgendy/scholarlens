import { useState } from "react";

export default function SearchBox () {
    const [searchTerm, setSearchTerm] = useState("");
    return(
        <div>
              <input 
              type="text" 
              placeholder="Search.." 
              value={searchTerm} 
              onChange={(e)=> setSearchTerm(e.target.value)}
              />
              <p>You typed: {searchTerm}</p>
        </div>

    )
}
