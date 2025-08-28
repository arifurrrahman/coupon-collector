import { useLoaderData } from "react-router-dom";
import BrandCard from "./BrandCard";
import { useState } from "react";
import { Helmet } from "react-helmet-async";


const Brands = () => {
    const data=useLoaderData()
    const [searchQuery, setSearchQuery]=useState('')
    const filterBrands=data.filter((item)=>
    item.brand_name.toLowerCase().includes(searchQuery.toLowerCase()))
    return (
        <>
        <Helmet>
            <title>Brands</title>
        </Helmet>
        <div className=" md:w-[90%] lg:w-[80%] mx-auto">
            <h1 className="lg:text-4xl text-2xl font-bold text-center py-10">Just For You <span className="lg:text-lg text-md">About These Deals</span></h1>
            <div className="flex justify-center mb-20">
                <div className="lg:w-[50%] md:w-[50%] w-[80%]">
                <input
                    type="text"
                    placeholder="Search brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full border border-gray-300 px-4 py-2 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                /></div></div>
            {
                filterBrands.length>0 ?
                filterBrands.map((item, idx)=><BrandCard key={idx} item={item}></BrandCard>):
                <p className="text-xl font-bold">No Brands Available</p>
            }
        </div>
        </>
    );
};

export default Brands;