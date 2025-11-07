import React, {useState,useEffect} from 'react'

export default function About() {

  const [count, setCount] = useState(0)
    const [count1, setCount1] = useState(0)
  

  useEffect(() => {
    console.log("hello")
    
  },[count])
  

  
  const reset = () => setCount(0);

  return (
    <div className='counter'>
      <h3>count : {count}</h3>
      <button onClick={() => setCount(count + 1)}>increment</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px"}}>decrement</button>
      <button onClick={reset} style={{marginLeft:"10px"}}>reset</button>
      

      <h3>count : {count1}</h3>
      <button onClick={() => setCount1(count1+ 1)}>increment</button>
      <button onClick={() => setCount1(count1- 1)} style={{ marginLeft: "10px"}}>decrement</button>
      <button onClick={reset} style={{marginLeft:"10px"}}>reset</button>



    </div>
  )
}

