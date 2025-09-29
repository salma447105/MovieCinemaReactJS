// export const favActions = createAsyncThunk(
//   'favorites/toggle',
//   async (movieId, { getState }) => {
//     const state = getState();
//     const isFavorite = state.favorites.includes(movieId);
//     if (isFavorite) {
//       // Remove from favorites
//       return { movieId, action: 'remove' };
//     } else {
//       // Add to favorites
//       return { movieId, action: 'add' };
//     }
//   }

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
// );
export const favoriteActions = (
  'favorites/sync',
   (favoriteData, { rejectWithValue }) => {
    try {
      // This is actually async - waiting for server response
      const response = axios.post('/api/favorites', favoriteData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
const favSlice = createSlice({
  name: 'favorites',
  initialState: [
    favs = [],
  ],
  reducers: {
    
    removeFavorite: (state, action) => {
    const movie = action.payload;
    const id = action.findIndex(fav => fav.id === movie.id);
    
    if (existingIndex >= 0) {
        // Remove if exists
        console.log("❌ Removed from favorites");
        return state.filter(index => index !== existingIndex);
        
    }else{
        console.log("Movie not found in favorites");
    }
},
  
  addFavorite: (state, action) => {
    const movie = action.payload;
    const existingIndex = state.findIndex(fav => fav.id === movie.id);
    if (existingIndex === -1) {
      state.push(movie);
      console.log("✅ Added to favorites");
    }else{
      console.log("Movie already in favorites");
    }
  }
  },
});
export const { addFavorite, removeFavorite } = favSlice.actions;
export default favSlice.reducer;



// const moviesSlice = createSlice({
//   name: 'movies',
//   initialState: {
//     items: [],
//     loading: false,
//     error: null,
//     imgSrc: "https://image.tmdb.org/t/p/w500",
//     favoriteIds: [], // new field
//   },
//   reducers: {
//     toggleFavorite: (state, action) => {
//       const movieId = action.payload;
//       const index = state.favoriteIds.indexOf(movieId);
//       if (index !== -1) {
//         state.favoriteIds.splice(index, 1); // remove if exists
//       } else {
//         state.favoriteIds.push(movieId); // add if not
//       }
//     },
//     // ... other reducers if any
//   },
//   // ... extraReducers for the async thunk
// });

// export const { toggleFavorite } = moviesSlice.actions;
// export default moviesSlice.reducer;
