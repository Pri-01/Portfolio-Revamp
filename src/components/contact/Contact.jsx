import React, { useState} from 'react';
import shapeOne from '../../assets/shape-1.png'
import Typed from 'typed.js';
import { useInView} from 'react-intersection-observer';
 
import {
  FaRegAddressBook,
  FaRegEnvelope,
  FaRegUser,
  FaRegMap,
} from "react-icons/fa";
import "./contact.css";
import axios from "axios";

const Contact = () => {

  const [isVisible, setIsVisible] = useState(false);
  const { ref, inView } = useInView({
    threshold:0
  });

  if (inView !== isVisible) {
    setIsVisible(inView);
  }

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => { //standard rule for form(same for all)
    const name = e.target.name;
    const value = e.target.value;
    setForm({ ...form, [name]: value }); //takes lil bit time 
  };

  // ye to grbar hai
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post(
        "https://sheet.best/api/sheets/bb171239-232d-4804-88ef-143fb435711a",
        form
      )
      .then((response) => {
        console.log(response);
        //clearing form fields
        setForm({  name: "",
        email: "",
        subject: "",
        message: ""})
        alert("Message sent succesfully")
      });
      // console.log(form)
  };

  const el = React.useRef(null);
  React.useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
       'Talk About Ideas',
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
    <section ref={ref} className="contact"  id="contact">
    {/* <section ref={ref} className={isVisible ? "contact" : 'hidden_contact1'} id="contact"> */}
      {/* <h2 className="section__title text-cs">Contact Me</h2> */}
      <h2 ref={ref} className={isVisible? 'section__title text-cs' : 'hidden'}>Contact Me</h2>
      {/* <p className="section__subtitle"> */}
      <p ref={ref} className={isVisible? 'section__subtitle text-cs' : 'hidden'}>
      {/* <p className="section__subtitle"> */}
        Let's <span><span ref={
                el
                } /></span>
      </p>

      <div className="contact__container container grid">
        <div className="contact__content">
          {/* <div className="contact__card"> */}
          <div ref={ref} className={isVisible ? "contact__card" : 'hidden_contact'}>

            <span className="contact__card-icon">
              <FaRegMap />
            </span>

            <h3 className="contact__card-title">Address</h3>
            <p className="contact__card-data">kolkata</p>
          </div>

          {/* <div className="contact__card"> */}
          <div ref={ref} className={isVisible ? "contact__card" : 'hidden_contact'}>

            <span className="contact__card-icon">
              <FaRegUser />
            </span>

            <h3 className="contact__card-title">Freelance</h3>
            <p className="contact__card-data">Available</p>
          </div>

          {/* <div className="contact__card"> */}
          <div ref={ref} className={isVisible ? "contact__card" : 'hidden_contact'}>

            <span className="contact__card-icon">
              <FaRegEnvelope />
            </span>

            <h3 className="contact__card-title">Email</h3>
            <p className="contact__card-data">pribhattacharya222@gmail.com</p>
          </div>

          {/* <div className="contact__card"> */}
          <div ref={ref} className={isVisible ? "contact__card" : 'hidden_contact'}>

            <span className="contact__card-icon">
              <FaRegAddressBook />
            </span>

            <h3 className="contact__card-title">Phone</h3>
            <p className="contact__card-data">9332943013</p>
          </div>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__form-group grid">
            {/* <div className="contact__form-div div-1"> */}
            <div ref={ref} className={isVisible ? "contact__form-div div-1" : 'hidden__input'}>
              <label className="contact__form-tag text-cs">
                Your full Name <b>*</b>
              </label>
              <input
                type="text"
                name="name"
                onChange={handleChange}
                value={form.name}
                className="contact__form-input"
              />
            </div>

            {/* <div className="contact__form-div div-2"> */}
            <div ref={ref} className={isVisible ? "contact__form-div div-2" : 'hidden__input'}>

              <label className="contact__form-tag text-cs">
                Your Email Address <b>*</b>
              </label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                value={form.email}
                className="contact__form-input"
              />
            </div>
          </div>

          {/* <div className="contact__form-div div-3"> */}
          <div ref={ref} className={isVisible ? "contact__form-div div-3" : 'hidden__input'}>

            <label className="contact__form-tag text-cs">
              Your Subject <b>*</b>
            </label>
            <input
              type="text"
              name="subject"
              onChange={handleChange}
              value={form.subject}
              className="contact__form-input"
            />
          </div>

           {/* <div className="contact__form-div contact__form-area div-4"> */}
           <div ref={ref} className={isVisible ? "contact__form-div contact__form-area div-4" : 'hidden__area'}>

            <label className="contact__form-tag text-cs">
              Your Message <b>*</b>
            </label>
            <textarea
              name="message"
              onChange={handleChange}
              value={form.message}
              className="contact__form-input"
            ></textarea>
          </div>

          {/* <div className="contact__submit"> */}
          <div ref={ref} className={isVisible ? "contact__submit" : 'hidden__sub'}>
            <p>* Accept the terms and conditions.</p>
            <button type="submit" className="btn text-cs">
              Send Mesage
            </button>
          </div>
        </form>
      </div>

      <div className="section__deco deco__left">
        <img src={shapeOne} alt="" className="shape" />
    </div>

    <div className="section__bg-wrapper">
        <span className='bg__title contact__bg'>Contact Me</span>
    </div>
    </section>
  );
};

export default Contact;
