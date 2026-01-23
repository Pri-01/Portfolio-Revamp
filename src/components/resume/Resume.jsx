import React, {useEffect, useState} from 'react'
import {cv} from '../../Data'
import Card from './Card'
import './resume.css'
import shapeOne from '../../assets/shape-1.png'
import Typed from 'typed.js';
import { useInView} from 'react-intersection-observer';


const Resume = () => {

    const [isVisible, setIsVisible] = useState(false);
    const { ref, inView } = useInView({
      threshold: 0 // Trigger animation when any part of the target enters the viewport
    });
  
    // useEffect(() => {
        if (inView !== isVisible) {
            setIsVisible(inView);
          }
    // }, [inView]);




    const el = React.useRef(null);

    React.useEffect(() => {
        const typed = new Typed(el.current, {
          strings: [
           'Story',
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


  return (
    // <section className="resume section" id="resume">
    <section ref={ref} className={isVisible ? "resume section" : 'hidden2'} id="resume">
        <h2 className="section__title text-cs">Education and Guides</h2>
        <p className="section__subtitle">
            My <span><span ref={
                el
                } /></span>
        </p>

        <div className="resume__container container grid">
        {/* <div ref={ref} className={isVisible ? "resume__container container grid" : 'resume__hide'}> */}
    
            <div className="resume__group">
                <h3 className="resume__heading">Education</h3>

                <div className="resume__items">
                    {cv.map((val,id) =>{
                        if(val.category === 'education'){
                            return(
                               <Card key={id} title={val.title} subtitle={val.subtitle} date={val.date} description={val.description} /> 
                            )
                        }
                    })}
                </div>
            </div>

            <div className="resume__group">
                <h3 className="resume__heading">Guide</h3>

                <div className="resume__items">
                    {cv.map((val,id) =>{
                        if(val.category === 'Guide'){
                            return(
                               <Card key={id} title={val.title} subtitle={val.subtitle} date={val.date} description={val.description} gui_desc={val.gui_desc}/> 
                            )
                        }
                    })}
                </div>
            </div>

        </div>

        <div className="section__deco deco__left">
        <img src={shapeOne} alt="" className="shape" />
    </div>

   
    </section>
  )
}

export default Resume
