import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import { IconButton } from '@mui/material';
import { FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../redux/store/slices/favSlice';

export default function MovieCard(movieData) {

  const dispatch = useDispatch();
  const [isFavorite, setIsFavorite] = React.useState(false);
    const favoriteMovies = useSelector((state) => state.favorites);
   
    const handleFavoriteClick = (event) => {
      console.log("fav movies from store",event)
      // setIsFavorite(!isFavorite);
      // if(isFavorite){
      //   console.log("add from fav")
      //   dispatch(addFavorite(movieData));
      // }else{
      //   console.log("remove from fav")
      //   dispatch(removeFavorite(movieData))
      // }
       setIsFavorite(!isFavorite);
    event.stopPropagation();
    if(!isFavorite){
      console.log("remove from fav")
      dispatch(removeFavorite(movieData));
    }else{
      console.log("add from fav")
      dispatch(addFavorite(movieData));
    }
     console.log("Favorite clicked for movie:", movieData.title);
    };

    
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={movieData.src}
          alt={movieData.title + " image"}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {movieData.overview}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button size="small" color="primary">
          Details
        </Button>
        <IconButton 
        onClick={handleFavoriteClick}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        color={isFavorite ? "error" : "default"}
        size="small"
    >
        {isFavorite ? <FavoriteOutlined /> : <FavoriteBorder />}
    </IconButton>
      </CardActions>
    </Card>
  );
}
