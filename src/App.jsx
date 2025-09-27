import { useState } from 'react'
import Movies from './components/Movies'
import Footer from './components/Footer'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from './Pages/Home'
import About from './Pages/About'
import New from './Pages/New'
import ResponsiveAppBar from './components/ResponsiveAppBar'
//import './App.css'

function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      {/* <Movies></Movies>
      <Footer></Footer> */}
      <Router>
      <ResponsiveAppBar></ResponsiveAppBar>
      <Routes>
        
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/new' element={<New/>}></Route>
      </Routes>
      </Router>
    </>
  )
}

export default App
