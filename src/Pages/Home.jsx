
import { Stack } from '@mui/material';
import Movies from '../components/Movies';
// import ResponsiveAppBar from "../components/ResponsiveAppBar";

const Home = () => {

    return (
        <>
        <Stack direction={"column"} spacing={2}>
            {/* <ResponsiveAppBar></ResponsiveAppBar> */}
            <Movies></Movies>
        </Stack>
        </>
    );
}

export default Home;

