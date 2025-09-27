import { Component } from "react";
import Movies from "../components/Movies";
import { Stack, Typography } from "@mui/material";

class New extends Component {
    // constructor(props) {
    //     super(props);
    // }
    // state = {  }
    render() { 
        return (<>
        <Stack justifyContent={"center"} padding={"3em"} height= "3em">
            <Typography variant="h4">
                New Films, just on Egybest
            </Typography>
        </Stack>
        <Movies></Movies>
        </>);
    }
}
 
export default New;