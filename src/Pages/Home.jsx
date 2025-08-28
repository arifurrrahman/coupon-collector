import { useContext } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import web from '../assets/web-removebg-preview.png'
import web2 from '../assets/web2-removebg-preview.png'
import Carousel from "../Components/Carousel";
import  { slides }  from '../../public/BrandPicture.json'
import { useLoaderData } from "react-router-dom";
import TopBrands from "../Components/TopBrands";
import HeadingMarquee from "../Components/HeadingMarquee";
import BrandsOnSale from "../Components/BrandsOnSale";
import FAQSection from "../Components/FAQSection";
import { Helmet } from "react-helmet-async";

const Home = () => {
    const data = useLoaderData()
    const { user } = useContext(AuthContext)

    return (
        <>
        <Helmet>
            <title>Home</title>
        </Helmet>
            <div className="bg-[#003366]">
                {
                    user && <div className="lg:flex md:flex justify-between items-center py-0 text-center text-xl text-white w-[80%] mx-auto">
                        <img className="hidden md:block lg:block" src={web} alt="" />
                        <div>
                            <h1 className="flex flex-col"><span>We&apos;re excited to have you here</span> <span className="text-4xl font-extrabold">{user.displayName}!</span></h1>
                            <p className="flex flex-col"><span className="text-xl font-semibold">Shop Your Favorite Stores</span>
                                <span className="text-4xl font-extrabold">Explore the latest updates below.</span></p>
                        </div>
                        <img className="hidden md:block lg:block" src={web2} alt="" />
                    </div>
                }
            </div>
            <Carousel slides={slides}></Carousel>
            <HeadingMarquee data={data}></HeadingMarquee>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 w-[90%] mx-auto">
                {
                    data.map((item, idx) => <TopBrands item={item} key={idx}></TopBrands>)
                }
            </div>
            <div className="w-[90%] mx-auto text-center my-20">
                <h1 className="text-xl lg:text-4xl font-bold">✨ Exclusive Deals Just for You! ✨</h1>
                <h1 className="text-xl lg:text-4xl font-bold">🛍️ Brands On Sell 🛍️</h1>
                <p className="text-md lg:text-xl">🔥 Shop More, Save More – Limited-Time Discounts Await! 🔥</p>
                <h1 className="text-left text-md lg:text-xl font-bold my-10">Brands with Special Offer</h1>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 w-[90%] mx-auto gap-4 my-20">
                {
                    data.map((item, idx) => {
                        if (item.isSaleOn) { return <BrandsOnSale item={item} key={idx}></BrandsOnSale> }
                        else return null
                    })
                }
            </div>
            <div className="w-[90%] mx-auto my-20"><FAQSection></FAQSection></div>
        </>
    );
};

export default Home;