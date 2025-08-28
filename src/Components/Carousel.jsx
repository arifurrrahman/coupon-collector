import { useCallback, useEffect, useState } from "react";
import { FaCircleArrowLeft, FaCircleArrowRight } from "react-icons/fa6";
import PropTypes from 'prop-types'

const Carousel = ({slides}) => {
    const [slide, setSlide]=useState(0)

    const handleNextSlide = useCallback(() => {
        setSlide((prevSlide) => (prevSlide === slides.length - 1 ? 0 : prevSlide + 1));
    }, [slides.length]);

    const handlePreSlide=()=>{
        setSlide((slide == 0 ? slides.length-1:slide-1))
    }
    useEffect(()=>{
        const interval=setInterval(handleNextSlide,5000)
        return ()=> clearInterval(interval)
    },[slide, handleNextSlide])
    return (
        <div className="flex justify-center items-center relative py-5 w-[90%] mx-auto">
            <FaCircleArrowLeft onClick={handlePreSlide} size={40} className="absolute left-1 text-white cursor-pointer drop-shadow-2xl" />
            {
                slides.map((item, idx)=>{
                    return <img src={item.src} key={idx} alt="" className={slide === idx?'w-full max-h-[400px] rounded-3xl':'hidden'} />
                })
            }
            <FaCircleArrowRight onClick={handleNextSlide} size={40} className="absolute right-1 text-white cursor-pointer" />
        </div>
    );
};



Carousel.propTypes={
    slides: PropTypes.array
}


export default Carousel;