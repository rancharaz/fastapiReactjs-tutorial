import { useState } from 'react'
import './App.css'
import Fruits from './components/Fruits'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          
        </div>
        <div>
          <h1>Fruit Management App</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
         <Fruits/>
 
      </section>

    
    </>
  )
}

export default App
