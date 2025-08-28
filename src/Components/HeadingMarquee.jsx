import Marquee from "react-fast-marquee";
import { NavLink } from "react-router-dom";
import PropTypes from 'prop-types'

const HeadingMarquee = ({data}) => {
    return (
        <>
        <div className="text-center my-10"><h1 className="md:text-xl lg:text-4xl font-bold">Explore the Best Deals from Top Brands! </h1>
                <p className="md:text-md lg:text-xl">Discover exclusive discounts from your favorite brands. Shop smarter, save bigger!</p></div>
                <div className="w-[90%] mx-auto flex items-center mb-5">
            <p className="border w-[50%] md:w-[30%] lg:w-[12%] bg-[#003366] text-white py-3 px-1 flex justify-center md:text-md lg:text-xl font-bold">Latest Offers</p>
        <Marquee speed={100} pauseOnHover direction="left" className="space-x-2">
            {
                data.map((item, idx)=><NavLink to={`/brands/${item._id}`} className='flex justify-center items-center gap-2' key={idx}><span><img src={item.brand_logo} alt="" /></span><span className="text-xl font-semibold">{item.brand_name}:</span><span className="mr-10 text-lg">{ item.description}</span></NavLink>)
            }
</Marquee>
</div>
</>
    );
};


HeadingMarquee.propTypes={
    data: PropTypes.array
}



export default HeadingMarquee;