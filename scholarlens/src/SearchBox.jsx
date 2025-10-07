import { useState, useEffect } from "react";

export default function SearchBox () {


    const [searchTerm, setSearchTerm] = useState("");
    const [results,setResults ] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(()=>{
        const q = searchTerm.trim();
        if (!q) {setResults([]);setError(null);setLoading(false);return;}
        
        const url = `https://api.openalex.org/works?search=${encodeURIComponent(q)}&page=1&per_page=5`;

        async function run(){
            try{
                setLoading(true);
                setError(null);
                const res = await fetch(url);
                if (!res.ok) throw new Error("Request failed"); 
                const data = await res.json();
                setResults(Array.isArray(data.results) ?  data.results : []);
            }catch(e){
                setError("Could not load results");
            } finally {
                setLoading(false);
            }
        }
        run();
    }, [searchTerm]);

    return(
        <div>
              <input 
              type="text" 
              placeholder="Search.." 
              value={searchTerm} 
              onChange={(e)=> setSearchTerm(e.target.value)}
              />
               {loading && <p>Loading…</p>}
                {error && <p>{error}</p>}
                {!loading && !error && results.length === 0 && searchTerm.trim() && <p>No results.</p>}

                <ul>
                    {results.map((p) => <li key={p.id}>{p.display_name}</li>)}
                </ul>
              <p>You typed: {searchTerm}</p>
        </div>

    )
}
