import React,{useState} from 'react'

function Button() {
          
          const [before, afterClick] = useState("")
          const pr = ()=> afterClick(before+" hi")

          return(
          <>
                    <p>hello</p>
                    <button onClick={pr}>click me</button>
                    <p>{before}</p>

          </>
          )
}

export default Button


