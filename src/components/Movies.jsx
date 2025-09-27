import Movie from "./Movie";
import { Component } from "react";
import axios from "axios"
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import SlideShow from "./SlideShow"
//import { useState } from 'react';

import {v4 as uuid} from "uuid"


class Movies extends Component{
    constructor(props){
        console.log("constructor");
        
        super(props);
        this.state = {
            data:{
                movies:[]
            },
            url: "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=9813ce01a72ca1bd2ae25f091898b1c7"
        
    }
    }
    
    render(){
        if(this.state.data.movies.length===0) return <h1>Not Yet</h1>
        return (
            <>
            {/* <SlideShow movies= {this.state.data.movies}></SlideShow> */}
            
        <Container fluid> {/* fluid prop makes the container full-width */}
        <Row>
          {this.state.data.movies.map((movie) => {
            return <Col key={movie.id} sm={6} md={4} lg={3} className="mb-4">
              {/* Pass movie data as props to the Movie component */}
              <Movie {...movie} />
            </Col>
    })}
        </Row>
      </Container>
            </>
        // this.state.data.movies.map((m)=>{
        //         console.log(m)
        //         return <Movie key={uuid()}{...m}></Movie>})
        )
    }


    shouldComponentUpdate(){
        console.log("shouldComponentUpdate");
        return true
        
    }
    componentDidUpdate(){
        console.log("componentDidUpdate");
        
    }
    componentDidMount(){
        // axios.get("https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=9813ce01a72ca1bd2ae25f091898b1c7").
        // then((res)=>this.setState({movies:res.data}))
        // console.log(this.state.movies)
        axios.get(this.state.url)
        .then((res) =>{
            this.setState({data:{movies: res.data.results}})
            console.log("res",res);
            
        } )
        .catch(err=>console.log(err))
        
    }
    
}
export default Movies;

// function render(){
//         console.log('render',this.state.data);
//         if(this.state.data.movies.length===0) return <h1>Not Yet</h1>
//         return (
//             <>
//             <Container fluid> {/* fluid prop makes the container full-width */}
//         <Row>
//           {/* Map through your movie data array */}
//           {this.state.data.movies.map((movie) => (
//             <Col key={movie.id} sm={6} md={4} lg={3} className="mb-4">
//               {/* Pass movie data as props to the Movie component */}
//               {this.state.data.movies.map((m)=>{
//                 console.log(m)
//                 return <Movie key={uuid()}{...m}></Movie>})}
//               {/* <Movie {...movie} /> */}
//             </Col>
//           ))}
//         </Row>
//       </Container>
            
//             </>
            
//     )
//     }


// const Movies = () => {
//     var [moviesLib] = useState([
//         {id:uuid(),name:"Movie1" ,date:2002},
//         {id:uuid(),name:"Movie2" ,date:2003},
//         {id:uuid(),name:"Movie3" ,date:2040},
//     ])
    
    
//     return (moviesLib.map((m)=><Movie {...m}></Movie>))
    
        
    
//}