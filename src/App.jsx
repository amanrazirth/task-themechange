import React, {useState} from 'react'
import Button from './Component/Button'
import './index.css'



function App() {
  const [theme, setTheme] = useState(true)
          
          const swit = () => setTheme(!theme)
  return (
            <div className={theme ? "dark-mode" : "light-mode"}>

                      <button onClick={swit} className='butS'>{theme ? "light" : "dark"}</button>
                      
                      <Button />
                      
    
                      
                      

    </div>
  )
}



export default App
