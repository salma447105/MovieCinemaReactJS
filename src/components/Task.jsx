import axios from "axios";
import { Component, PureComponent } from "react";
import myImg from"../assets/1.jpg"
class Task extends Component{
    constructor (props){
        super(props)

        this.state={
        task:null
    }
    console.log("constructor");
    }
   
     render(){
        console.log("render");
        const handleClick=(e)=>{
            //  console.log(e);
            // this.state.task.completed=true;
            // this.setState({task:{...this.state.task,completed:true}})
            this.setState((oldState)=>{return{task:{...oldState.task,completed:true}}})
            console.log(this.state.task.completed);
        }
        if (!this.state.task) return <h1>Loading......</h1>
        return <h1>Task of {this.state.task.title} ,{this.state.task.completed?"Done" :"inProgress"} 
               <button onClick={handleClick}>Mark as Done</button>

               <img src={myImg}></img>
         </h1>
    }   
    componentDidMount(){
        console.log("componentDidMount");
        // callApi

        // 1
        // fetch("https://jsonplaceholder.typicode.com/todos/1")
        // .then(res=>res.json())
        // .then(data=>this.setState({task:data}))

        // 2
        axios.get("https://jsonplaceholder.typicode.com/todos/1")
        .then(res=>this.setState({task:res.data}))
        .catch(err=>console.log(err))
    }
    // state={
    //     name:"React" ,
    //     version:19,
    //     arr:["hi","hello"],
    //     obj:{id:"1" , name:"Hamed"}
    // }
    componentWillUnmount(){
        console.log("componentWillUnmount");
    }
   
   shouldComponentUpdate(){
    console.log("shouldComponentUpdate");
    return true
   }
   componentDidUpdate(){
    console.log("componentDidUpdate");
   }
}
export default Task;