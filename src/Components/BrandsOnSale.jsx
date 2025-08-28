import Aos from 'aos';
import PropTypes from 'prop-types'
import { useEffect } from 'react';
import 'aos/dist/aos.css'

const BrandsOnSale = ({item}) => {
  useEffect(()=>{
    Aos.init({duration:1000})
  },[])
    return (
        <div className='flex flex-col items-center justify-center p-4 space-y-3 shadow-2xl rounded-xl' data-aos="zoom-in-right">
            <img className='w-40 h-40 rounded-full' src={item.brand_img} alt="" />
            <h1 className='text-3xl font-bold'>{item.brand_name}</h1>
            <h1 className='text-lg font-semibold '>Coupons: {item.totalCoupons}</h1>
            <h1 className='text-lg font-semibold '>{item.category}</h1>
        </div>
    );
};



BrandsOnSale.propTypes = {
    item: PropTypes.object
}


export default BrandsOnSale;