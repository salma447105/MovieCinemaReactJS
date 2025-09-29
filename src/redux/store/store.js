import { configureStore } from "@reduxjs/toolkit";
import favReducer from "../store/slices/favSlice";


const store=configureStore({
    reducer:{
        favorites:favReducer,
    }
})
export default store;