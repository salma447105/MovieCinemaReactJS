import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import ResponsiveAppBar from "../components/ResponsiveAppBar";

const Layout = () => {
  return (
    <>
    <div>
        <ResponsiveAppBar />
        <Outlet />
        <Footer />
    </div>
       
    </>
  );
}
export default Layout;