// import { Typography } from "@mui/material";
// import { useDispatch, useSelector } from 'react-redux';
// const Favorites = () => {
//     const dispatch = useDispatch();
//     const favoriteMovies = useSelector((state) => state.favorites);
//     return ( 
//         <Typography variant="h1" component="div" gutterBottom sx={{ width: '100%', margin: '20px' }}>       
//             Favorites Page
//         </Typography>
//      );
// }

// export default Favorites;

import { Typography, Grid, Box } from "@mui/material";
import { useSelector } from 'react-redux';
import MovieCard from "../components/Card";

const Favorites = () => {
    const favoriteMovies = useSelector((state) => state.favorites);
    console.log("Favorite movies from store:", favoriteMovies);
    return ( 
        <Box sx={{ padding: 3 }}>
            <Typography variant="h1" component="div" gutterBottom>
                Favorites Page ({favoriteMovies.length})
            </Typography>
            
            {favoriteMovies.length === 0 ? (
                <Typography variant="h6" color="textSecondary">
                    No favorite movies yet. Click the heart icon on movies to add them!
                </Typography>
            ) : (
                <Grid container spacing={3}>
                    {favoriteMovies.map(movie => (
                        <Grid  key={movie.id}>
                            <MovieCard
                                id={movie.id}
                                title={movie.title}
                                overview={movie.overview}
                                src={movie.src}
                                // Pass any other required props
                            />
                        </Grid>
                    ))}
                </Grid>
            )}
        </Box>
    );
}

export default Favorites;