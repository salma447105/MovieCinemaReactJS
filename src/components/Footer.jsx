import { Component } from "react";

class Footer extends Component{
    constructor(props){
        super(props);
        this.state = {
            styleObj : {
                bottom:0, 
                color:"black", 
                backgroundColor: 'lightblue', 
                position:"fixed", 
                textAlign:"center",
                left:0, 
                width:"100%"
            }

        }
    }
    render(){
        return(
        <div style={this.state.styleObj}>Salma Khaled</div>
    )
    }
    
}
export default Footer;