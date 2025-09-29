
import SlideShow from "./SlideShow"
//import { useState } from 'react';

import {v4 as uuid} from "uuid"
import { Box, Grid, Paper, styled, Typography } from "@mui/material";
import { useContext } from "react";
import MovieCard from "./Card";
import { movieContextNew}  from "../contexts/MovieContext";
import { useLoaderData } from "react-router-dom";

const Movies = () => {
    console.log("rendering movies");
    const { imgSrc } = useContext(movieContextNew);


    const subOverview = (word)=>{
            let x = word.substring(0,150) + "..."
            return x
        }


    const movies = useLoaderData();
        console.log("movies from loader",movies);
    
    // const moviesUrl = "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=9813ce01a72ca1bd2ae25f091898b1c7";
    if (movies.length === 0) return (
        <Typography variant="h1" component="div" gutterBottom sx={{ width: '100%', margin: '20px' }}>
            Not Yet
        </Typography>
    );

    return (
        <>
            <Box sx={{ width: '100%' }}>
                <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 4 }}>
                    <Typography variant="h4" component="div" gutterBottom sx={{ width: '100%', margin: '20px' }}>
                        Popular Movies
                    </Typography>
                    {movies.map((movie) => {
                        return <Grid ml={"auto"} key={uuid()}>
                            <MovieCard
                            overview = {subOverview(movie.overview)} 
                            title = {movie.title} 
                            src = {imgSrc + movie.backdrop_path}></MovieCard>
                        </Grid>
                    })}
                </Grid>
            </Box>
        </>
    );
}


// }
export default Movies;
