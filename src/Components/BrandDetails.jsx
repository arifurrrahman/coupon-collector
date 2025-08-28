import { useLoaderData, useParams } from "react-router-dom";
import ReactStars from "react-stars";
import CopyToClipboard from "react-copy-to-clipboard";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";



const BrandDetails = () => {
    const data=useLoaderData()
    const params =useParams()
    const brand=data.find(item=>item._id==params.id)
    const {coupons} =brand
    return (
        <div>
            <Helmet>
                <title>{brand.brand_name}</title>
            </Helmet>
            <div className="w-[90%] md:w-[80%] lg:w-[40%] mx-auto py-16">
            <h1 className="text-xl lg:text-4xl font-bold mb-7 text-center">Unlock Exclusive Deals & Save Big!</h1>
            <div className="shadow-2xl rounded-2xl space-y-1">
            <img className="rounded-t-xl w-full h-60" src={brand.brand_img} alt="" />
            <div className='px-2 py-4'>
            <h1 className='text-3xl font-bold'>{brand.brand_name}</h1>
            <h1 className='text-xl'>{brand.category}</h1>
            <div className="lg:flex md:flex justify-between items-center">
            <div>
            {
                coupons.map((item, idx)=> <div key={idx}> <h1 className='text-md font-bold mb-3' >{item.description}</h1>
                <h1>{item.expiry_date}</h1>
                <h1>{item.condition}</h1>
                <h1>{item.coupon_type}</h1></div>)
            }
            </div>
            <div>
            {
                coupons.map((item, idx)=><div className="lg:flex md:flex  items-center justify-between gap-4 mb-3" key={idx}><p className="text-md font-semibold">{item.coupon_code}</p><CopyToClipboard text={item.coupon_code} onCopy={()=>{toast.success('Copied to Clipboard')}}><button className="text-white text-sm md:text-lg lg:text-lg bg-[#285b8e] px-2 py-1 rounded-xl">
                    Copy Code
                </button></CopyToClipboard></div> )
            }
            </div>
            </div>
            <span className='flex items-center gap-4'><p><ReactStars
                count={5}
                value={brand.rating}
                size={35}
                color2={'#FFCC00'} /></p>
            <h1 className='text-xl font-bold'>{brand.rating}</h1></span>
            <button className='btn bg-[#003366] text-white text-lg font-bold w-full'><a href={brand.shop_Link} target="_blank" rel="noopener noreferrer">
                Use Coupon Now
            </a>
            </button>
            
            </div>
        </div>
            </div>
        </div>
    );
};

export default BrandDetails;