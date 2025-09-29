
import { Stack } from '@mui/material';
import Movies from '../components/Movies';
import { Outlet } from 'react-router-dom';
// import ResponsiveAppBar from "../components/ResponsiveAppBar";

const Home = () => {

    return (
        <>
        <Stack direction={"column"} spacing={2}>
            {/* <ResponsiveAppBar></ResponsiveAppBar> */}
            {/* <Outlet> */}
            <Movies></Movies>
            
        </Stack>
        </>
    );
}

export default Home;

