import { Component } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import MovieCard from "./Card";

class Movie extends Component {
    constructor(props) {
        super(props);
    }
    state = {  
        // styleObj:{
        //     backgroundColor: "lightskyblue", 
        //     color: "black",
        //     width: "80%",
        //     margin:"auto", 
        //    // display:""
        // },
        src: "https://image.tmdb.org/t/p/w500" + this.props.backdrop_path
    }
    subOverview = (word)=>{
        let x = word.substring(0,150) + "..."
        return x
    }
    render() { 
        return (
        <>

        {/* <h1>{this.state.src}</hnpm install react-bootstrap bootstrap1> */}
        
        <MovieCard overview = {this.subOverview(this.props.overview)} title = {this.props.title} src = {this.state.src}></MovieCard>
        {/* <div className="card row" style={{width: "18rem"}}>
            <img src={this.state.src} className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">{this.props.title}</h5>
                <p className="card-text"> {this.subOverview(this.props.overview)}.</p>
                <a href="#" className="btn btn-primary">Details</a>
            </div>
        </div> */}
            {/* <div style={this.state.styleObj}>
                <h3>Movie name: </h3>
                <h3>Year of production: </h3>
            </div> */}
        </>
        );
    }
}
 
export default Movie;