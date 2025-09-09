import { useState } from "react"

function estrella(star, i){
    const [raiting, setRaitin] = useState(0);

    return(
    <span  key= {i} className={star>raiting ? "star" : 'active'}><a onClick={()=>(setRaitin((prev) => { 
                console.log(prev); 
                return star;
              }))}>{'\u2605'}</a></span>
    )
}

  export default estrella