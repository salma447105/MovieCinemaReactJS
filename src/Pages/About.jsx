import styled from "@emotion/styled";
import { Typography } from "@mui/material";
import Stack from "@mui/material/Stack";
import { Component } from "react";
// let styleStack = styled()()
class About extends Component {
    // constructor(props) {
    //     super(props);
    // }
    // state = {  }
    
    render() { 
        return (<>
        <Stack direction={"column"} justifyContent={"center"} padding={"10em"}>
            <Typography variant="h4">
                Hello we are EgyBest
                Dedicated online cinema just for you 
            </Typography>
        </Stack>
        
        </>);
    }
}
 
export default About;