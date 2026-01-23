import React from 'react'
import {services} from '../../Data'
// import { FaArrowRight } from "react-icons/fa";
import shapeTwo from '../../assets/shape-2.png'
import shapeOne from '../../assets/shape-1.png'
import Typed from 'typed.js';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination } from 'swiper/modules';
import './services.css'
import { useState } from 'react';
import { useInView} from 'react-intersection-observer';
 
const Services = () => {
  const el = React.useRef(null);

  React.useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
       'Interests',
      ],
      smartBackspace: true,
      typeSpeed: 50,
      loop: true,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

// const{ref, InView} = useInView({
//   threshold:0,
// })
  

//chtgpt

// const [isVisible, setIsVisible] = useState(false);

// const handleIntersection = (inView) => {
//   if (inView) {
//     setIsVisible(true);
//   }
// };

const [isVisible, setIsVisible] = useState(false);
  const { ref, inView } = useInView({
    threshold:0
  });
  if (inView !== isVisible) {
    setIsVisible(inView);
  }
//done

  return (
    <section ref={ref} className= 'services section'id="services">
    {/* <section ref={ref} className={isVisible ? "services section" : 'hidden1'} id="services"> */}
        <h2 ref={ref} className={isVisible? 'section__title text-cs' : 'hidden'}>What I Do</h2>


          <p ref={ref} className={isVisible ? 'section__subtitle' : 'hidden'}>
             My <span><span ref={
                el
                } /></span>
          </p>

        <Swiper 
        spaceBetween={30}        
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          540: {
            slidesPerView: 1,
            spaceBetween: 30,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1200: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
        }}
        modules={[Pagination]}
        ref={ref}
        className={isVisible?"services__container container mySwiper" : 'hidden'}>
            {services.map(({name, title, description}, index) =>{
                return (
                    <SwiperSlide className="services__item card card-one" key={index}>
                        <span className='services__subtitle text-cs'>{name}</span>

                        <h3 className="services__title">{title}</h3>

                        <p className="services__desc">{description}</p>
                        {/* <a href="" className="link">
                            See Pricing
                            <FaArrowRight className='link__icon'/>
                        </a> */}

                        <img src={shapeTwo} alt="" className="shape c__shape" />
                    </SwiperSlide>
                )
            })}
        </Swiper>
        <div className="section__deco deco__right">
        <img src={shapeOne} alt="" className="shape" />
    </div>

    <div className="section__bg-wrapper">
        <span className='bg__title'>Services</span>
    </div>
    </section>
  )
}

export default Services
