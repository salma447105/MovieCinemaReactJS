import { memo } from "react";

const User=({id,name,age ,children})=>{
    // console.log(props);
    // const {id,name,age ,children}=props
    var x=false
    return <div style={{backgroundColor:"violet" , margin:20 , padding:10} }>
     <h1>Id : {id}</h1>
     <h1>Name : {name}</h1>
     {/* <h1>Age : {age?age:18}</h1> */}
     {/* <h1>Age : {age||20}</h1> */}
     {age>0 &&<h1>Age : {age}</h1>}
{/* <h1>x={x}</h1> */}
     <h1>{children}</h1>
     {/* <h1>x={x||0}</h1> */}

     </div>
}
export default memo(User);