import { useState } from 'react'
import Movies from './components/Movies'
import Footer from './components/Footer'
import { BrowserRouter as Router, Routes, Route,  createBrowserRouter, RouterProvider} from "react-router-dom";
import Home from './Pages/Home'
import About from './Pages/About'
import New from './Pages/New'
import ResponsiveAppBar from './components/ResponsiveAppBar'
import MovieContext from './contexts/MovieContext';
import Layout from './Pages/Layout';
import ErrorBoundary from './Pages/ErrorBoundry';
import axios from 'axios';
import Favorites from './Pages/Favorites';
import { Provider } from 'react-redux';
import store from "./redux/store/store"
//import './App.css'

function App() {
  //const [count, setCount] = useState(0)
  const moviesUrl = "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=9813ce01a72ca1bd2ae25f091898b1c7";
  const getMovies = async () => {
    try {
        const response = await axios.get(moviesUrl);
        return response.data.results; // Return the movies array
    } catch (error) {
        throw new Error("Failed to fetch movies");
    }
  };

    let routes = createBrowserRouter([
      {path:"/",
      element:<Layout></Layout>,
      children:[
        {index:true,element:<Home></Home>,loader:getMovies,errorElement:<ErrorBoundary></ErrorBoundary>, hydrateFallbackElement: <div>Loading...</div>},
        {path:"about" ,element:<About/>},
        {path:"new" ,element:<New/>},
        {path:"favorites" ,element:<Favorites/>},
    ]}
    ])

  return (
    <>
      {/* <Movies></Movies>
      <Footer></Footer> */}
      <Provider store={store}>

        <MovieContext>
          <RouterProvider router={routes}>

          </RouterProvider>
      
        </MovieContext>
      </Provider>
    </>
  )
}

export default App

  {/* <Router>
      <ResponsiveAppBar></ResponsiveAppBar>
      <Routes>
        
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/new' element={<New/>}></Route>
      </Routes>
      </Router> */}