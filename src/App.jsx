import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Todolist from './Components/Todolist'
import Slider from './Slidershow/Slider'
import Cardone from './Cardone'
import img1 from "./assets/image/movie1.jpg";
import img2 from"./assets/image/movie2.jpg";
import img3 from "./assets/image/movie3.jpg"
function App() {
  
  return (
    <>
      
      {/* <Navbar />
       <Todolist />
       
      */}
{/* <Slider />    */}
      <Cardone name="Movie1"  details="Dp1" rating={3} image={img1}/>
      <Cardone name="Movie2" details="Dp2" rating={2} image={img2}/>
      <Cardone name="Movie3" details="Dp3" rating={1} image={img3}/>

    </>
  )
}

export default App
