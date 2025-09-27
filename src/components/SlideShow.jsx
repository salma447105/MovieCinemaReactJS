import { useState } from "react";

const SlideShow = ({movies})=>{
    const [data, setData] = useState({
        imageUrl: "https://image.tmdb.org/t/p/w500",
        index: 1
    })
    console.log(movies)
    const next = "<<"
    let ImgArr;
    const nextImage = ()=>{
        setData((lastData)=>({...data, [data.index]: (lastData.index + 1) % movies.lenght}))
        ImgArr = getImgsArr();
        console.log(ImgArr[0])
    }
    
    const prevImage = ()=>{// + movies.lenght() to prevent negative index
        setData((lastData)=>({...data, index: (lastData.index - 1 + movies.lenght) % movies.lenght}))
    }

    const getImgsArr = ()=>{
        const currImg = movies[data.index];
        let prevIamge = "";
        if(data.index != 0) prevIamge = movies[data.index - 1];
        let nextImage = "";
        if(data.index != movies.lenght) nextImage = movies[data.index + 1];
        return [
            data.imageUrl + prevIamge?.backdrop_path,
            data.imageUrl + currImg?.backdrop_path,
            data.imageUrl + nextImage?.backdrop_path,
        ]
    }
    // this.setState({imageUrl: "https://image.tmdb.org/t/p/w500"})
    // this.setState({index: 0})
    ImgArr = getImgsArr();
   console.log(ImgArr[0])
    
    return(<>
    <div style={{ display:"-ms-grid",justifyContent:"space-around",}}>
        <img src = {ImgArr[0]} sizes="30*30"></img>
        {/* double left arrow */}
        <button onClick={prevImage}>&lt;&lt;</button>
        <img src = {ImgArr[1]}></img>
        <button onClick={nextImage}>next</button>
        <img  src = {ImgArr[2]}></img>
    </div>
        
    </>)
}
export default SlideShow