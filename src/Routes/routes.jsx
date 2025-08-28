import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import AuthLogin from "../Components/AuthLogin";
import AuthRegistration from "../Components/AuthRegistration";
import Home from "../Pages/Home";
import Brands from "../Components/Brands";
import PrivateComp from "../Components/PrivateComp";
import BrandDetails from "../Components/BrandDetails";
import PrivateProfile from "../Components/PrivateProfile";
import UpdateProfile from "../Components/UpdateProfile";
import PrivateCompHolder from "../Components/PrivateCompHolder";
import ForgetPAssword from "../Components/ForgetPAssword";
import NotFound from "../Components/NotFound";

const router=createBrowserRouter([
    {
        path:'/',
        element:<MainLayout></MainLayout>,
        children:[
            {
                path:'/',
                loader: ()=>fetch('/BrandCouponData.json'),
                element:<Home></Home>
            },
            {
                path:'/auth/login',
                loader:()=>fetch('/BrandCouponData.json'),
                element:<AuthLogin></AuthLogin>
            },
            {
                path:'/auth/registration',
                element:<AuthRegistration></AuthRegistration>
            },
            {
                path:'/forgetPass',
                element:<ForgetPAssword></ForgetPAssword>
            },
            {
                path:'/brand',
                loader: ()=>fetch('/BrandCouponData.json'),
                element:<Brands></Brands>
            },
            {
                path:'/brands/:id',
                loader:()=>fetch('/BrandCouponData.json'),
                element:<PrivateComp>
                    <BrandDetails></BrandDetails>
                </PrivateComp>
            },
            {
                path:'/profile',
                element:<PrivateCompHolder>
                    <PrivateProfile></PrivateProfile>
                </PrivateCompHolder>
            },
            {
                path:'/update',
                element:<PrivateCompHolder>
                    <UpdateProfile></UpdateProfile>
                </PrivateCompHolder>
            },
            {
                path:"*",
                element:<NotFound></NotFound>
            }
        ]
    }
    
    
])

export default router;