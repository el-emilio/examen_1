//import { useState } from "react"
import estrella from "./estrella"

function Rate() {
    //const [raiting, setRaitin] = useState(0)
    const starts = Array.from({length: 5}, (_,i)=>(i+1))
  

    return (
      <>
        
        <div>
            <div className="stars">
              {/*starts.map((star,i) => (<span  key= {i} className={star>raiting ? "star" : 'active'}><a onClick={()=>(setRaitin(star))}>{'\u2605'}</a></span>))*/
              starts.map((star,i) => (estrella(star, i)))
              } 
            </div>
            
            
        </div>
      </>
    )
  }
  
  export default Rate