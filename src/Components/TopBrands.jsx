import Aos from 'aos';
import PropTypes from 'prop-types'
import { useEffect } from 'react';
import ReactStars from 'react-stars';
import 'aos/dist/aos.css'

const TopBrands = ({ item }) => {
    useEffect(()=>{
        Aos.init({duration: 1000});
    },[])
    const { brand_name, rating, brand_img, category, shop_Link, coupons } = item
    return (
        <div className="shadow-2xl rounded-2xl space-y-1" data-aos="fade-up">
            <div data-aos="flip-left">
            <img className="rounded-t-xl w-full h-60" src={brand_img} alt="" />
            </div>
            <div className='px-2 py-4'>
            <h1 className='text-3xl font-bold'>{brand_name}</h1>
            <h1 className='text-xl'>{category}</h1>
            {
                coupons.map((item, idx)=> <h1 className='text-md font-bold' key={idx}>{item.description}</h1>)
            }
            <span className='flex items-center gap-4'><p><ReactStars
                count={5}
                value={rating}
                size={35}
                color2={'#FFCC00'} /></p>
            <h1 className='text-xl font-bold'>{rating}</h1></span>
            <button className='btn bg-[#003366] text-white text-lg font-bold w-full'><a href={shop_Link} target="_blank" rel="noopener noreferrer">
                Explore Exclusive Offers
            </a>
            </button>
            </div>
        </div>
    );
};


TopBrands.propTypes = {
    item: PropTypes.object
}



export default TopBrands;