import { motion } from 'framer-motion'
import { Link } from 'react-router-dom';
import ReactStars from 'react-stars';

const BrandCard = (props={}) => {
    const {item}=props || {}
   
    return (
        <div className="shadow-2xl rounded-2xl space-y-1 w-[80%] lg:w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-3 mb-10 items-center py-8 px-4 gap-4">
            <div className='lg:flex lg:flex-col lg:items-center'>
            <img className="rounded-t-xl w-full md:w-[50%] lg:w-[50%]" src={item.brand_logo} alt="" />
            <h1 className='md:text-xl lg:text-3xl font-bold'>{item.brand_name}</h1>
            <span className='flex items-center gap-4'><p><ReactStars
                count={5}
                value={item.rating}
                size={35}
                color2={'#FFCC00'} /></p>
            <h1 className='text-xl font-bold'>{item.rating}</h1></span>
            </div>
            <div className='flex flex-col'>
            <h1 className='text-3xl font-bold'>{item.brand_name}</h1>
            <p className='text-lg'>{item.description}</p>
            </div>
            <div className='px-2 py-4 flex flex-col items-center gap-3'>
            {
                item.isSaleOn ? <motion.h1 className='text-xl text-green-500 font-bold' animate={{y:[0, -10, 0]}} transition={{repeat:Infinity, duration: 0.5, ease:"easeInOut" }}>Sale is On</motion.h1>: <h1 className='text-lg font-bold'>No Sale is going on now</h1>
            }
            <Link to={`/brands/${item._id}`} className='btn'>View Coupons</Link>
            
            
            </div>
        </div>
    );
};

export default BrandCard;