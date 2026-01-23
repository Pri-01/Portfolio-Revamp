import React, {useState} from 'react'
import {FaArrowRight} from 'react-icons/fa'
// import Blog1 from "../../assets/blog1.jpg"
// import Blog2 from "../../assets/blog2.jpg"
// import Blog3 from "../../assets/blog3.jpg"
import './blog.css'
import shapeOne from '../../assets/shape-1.png'
import Typed from 'typed.js';
import { useInView} from 'react-intersection-observer';



const Blog = () => {

  
  const [isVisible, setIsVisible] = useState(false);
  const { ref, inView } = useInView({
    threshold:0
  });

  if (inView !== isVisible) {
    setIsVisible(inView);
  }



  const el = React.useRef(null);
  React.useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
       'Dreams',
      ],
      typeSpeed: 50,
      loop: true,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  return (
    <section ref={ref} className="blog section" id='blog'>
    {/* <section ref={ref} className={isVisible ? "blog section" : 'hidden'} id='blog'> */}
        {/* <h2 className="section__title text-cs">Hobbies</h2> */}
        <h2 ref={ref} className={isVisible? 'section__title text-cs' : 'hidden'}>Hobbies</h2>
        {/* <p className="section__subtitle"> */}
        <p ref={ref} className={isVisible? 'section__subtitle text-cs' : 'hidden'}>
            My <span><span ref={
                el
                } /></span>
        </p>

        <div className="blog__container container grid">
            {/* <div className="blog__item card card-two"> */}
            <div ref={ref} className={isVisible ? "blog__item card card-two" : 'hide__card'}>
                {/* <span className="blog__date text-cs">
                    October 30, 2022
                </span> */}
                <h3 className="blog__title">Cricket</h3>
                {/* <h3 ref={ref} className={isVisible ? "blog__title" : 'hidden'}>Cricket</h3> */}
                <p className="blog__desc">
                {/* <p ref={ref} className={isVisible ? "blog__desc" : 'hidden'}> */}
                  
                  Cricket, often dubbed as the gentleman's game, is a sport beloved by millions around the globe.Originating in England in the 16th century, it has since evolved into one of the most popular sports in countries such as India, Australia and England itself, among others. </p>

               <button className="btn"><a href="https://en.wikipedia.org/wiki/Cricket" className="link">
                Read more
                <FaArrowRight className='link__icon'/>
              </a></button> 

              <img src="data:image/jpeg;base64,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" alt="" className="blog__img" />
            </div>

            {/* <div className="blog__item card card-two"> */}
            <div ref={ref} className={isVisible ? "blog__item card card-two" : 'hide__card'}>
                {/* <span className="blog__date text-cs">
                    October 30, 2022
                </span> */}
                <h3 className="blog__title">Indian Airforce</h3>
                {/* <h3 ref={ref} className={isVisible ? "blog__title" : 'hidden'}>Indian Airforce</h3> */}
                <p className="blog__desc">
                {/* <p ref={ref} className={isVisible ? "blog__desc" : 'hidden'}> */}
The Indian Air Force (IAF) stands as one of the most formidable aerial defense forces globally, known for its modernization efforts, strategic capabilities, and operational prowess. Established on October 8, 1932, the IAF has evolved into a multi-role force equipped with cutting-edge aircraft, advanced technology, and highly skilled personnel.</p>

             <button className="btn">  <a href="https://en.wikipedia.org/wiki/Indian_Air_Force" className="link">
                Read more
                <FaArrowRight className='link__icon'/>
              </a></button> 

              <img src="data:image/jpeg;base64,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" alt="" className="blog__img" />
            </div>

            {/* <div className="blog__item card card-two"> */}
            <div ref={ref} className={isVisible ? "blog__item card card-two" : 'hide__card'}>
                {/* <span className="blog__date text-cs">
                    October 30, 2022
                </span> */}
                <h3 className="blog__title">Bike riding</h3>
                {/* <h3 ref={ref} className={isVisible ? "blog__title" : 'hidden'}>Bike Riding</h3> */}
                <p className="blog__desc">
                {/* <p ref={ref} className={isVisible ? "blog__desc" : 'hidden'}> */}
                  Bike riding, with its intoxicating blend of freedom and adventure, has long captivated the hearts of enthusiasts worldwide. Whether navigating bustling city streets, winding through serene countryside lanes, or conquering rugged mountain trails, the experience of biking offers a unique communion with the environment and oneself.</p>

             <button className="btn"> 
             
             <a href="https://www.acko.com/two-wheeler-insurance/top-15-reasons-t" className="link">
                Read more
                <FaArrowRight className='link__icon'/>
              </a></button>  

              <img src="https://images.ctfassets.net/uwf0n1j71a7j/1f7YmFaSQsc2oCQuAXW4e7/92901f498c50c1b84f1c9505188f37af/reasons-to-ride-a-bike.png?fm=webp&w=800&q=75" alt="" className="blog__img" />
            </div>
        </div>

        <div className="section__deco deco__right">
        <img src={shapeOne} alt="" className="shape" />
    </div>

    <div className="section__bg-wrapper">
        <span className='bg__title'>Hobbies</span>
    </div>
    </section>
  )
}

export default Blog
