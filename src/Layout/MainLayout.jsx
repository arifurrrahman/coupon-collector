import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Toaster } from "react-hot-toast";


const MainLayout = () => {
    return (
        <>
        <Toaster></Toaster>
        <Navbar></Navbar>
        <div className="min-h-[calc(100vh-290px)]"><Outlet></Outlet></div>
        <Footer></Footer>
        </>
    );
};

export default MainLayout;