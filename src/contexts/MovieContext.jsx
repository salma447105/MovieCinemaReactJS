import React, { use, useCallback, useMemo } from 'react';
import axios from "axios";
import { createContext, useEffect, useState } from "react";



export const movieContextNew = createContext();
const MovieContext = ({ children })=>{
    console.log("inside movie context");

    
    const [imgSrc, setImgSrc] = useState("https://image.tmdb.org/t/p/w500");
    return (
        <movieContextNew.Provider value={{imgSrc, setImgSrc}}>
            {children}
        </movieContextNew.Provider>
    );
}
export default MovieContext;