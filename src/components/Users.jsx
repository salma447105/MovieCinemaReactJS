import React, { useState } from 'react';
import User from '../components/user';
import {v4 as uuid} from "uuid"
const Users = () => {
    const [usersArr]=useState([
        {id:uuid(),name:"Ahmed" ,age:20},
        {id:uuid(),name:"Omar" ,age:23},
        {id:uuid(),name:"Mona" ,age:40},
        {id:uuid(),name:"Yomna" ,age:25},
        {id:uuid(),name:"Laila" ,age:10},

    ])
    console.log(usersArr);
    return (
        <div>
            {/* <h1>fghjkl;</h1> */}
            {/* <User test="hi"></User> */}
            {usersArr.map((u)=>{return <User key={uuid()} id={u.id} name={u.name} age={0}></User>})}
            {/* {usersArr.map((u)=>{return <User userData={u}></User>})} */}
            {/* {usersArr.map((u)=> <User key={uuid()} {...u}>  */}
                {/* <button>done</button>
                <button>done</button>
                <button>done</button>
                <button>done</button>

            </User>)} */}
       
        </div>
    );
}

export default Users;

