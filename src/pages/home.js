import {React, useEffect} from 'react';
import {
    FaUser
  } from "react-icons/fa";
import profilePicture from "../assets/picture19.jpg";
import { Link } from "react-router-dom";
import { Typewriter } from 'react-simple-typewriter'


function Home() {

    useEffect(() => {
        window.scrollTo(0, 0)
      }, []);

  return (
    <>
    {/* home section starts */}
    <section className="home">
      <div className='fullImageBox'>
      <div className="image cursorPointer">
      {/* <img src={profilePicture} alt="profilePicture"/> */}
      
      <div className='imgContent'>
      {/* <img src={profilePicture} alt="profilePicture"/>  */}
          <h2> Sathishkumar<br/><span> Front-End Developer </span> </h2>
          <Link to="/contact"> Contact me </Link>
      </div>
    </div>

      </div>
    
    <div className="content">
      <h3> Hi, I Am Sathishkumar </h3>
      <span> <Typewriter
            words={['I \'m a front-end developer' ]}
            loop={0}
            cursor
            // cursorStyle='_'
            typeSpeed={100}
            deleteSpeed={80}
            delaySpeed={1000}
          /> </span>
      
      <p> Motivated and detail-oriented Computer Science student with hands-on experience in front-end development technologies 
such as HTML, CSS, JavaScript, and React.Dedicated learning, improving, and contributing to real-world projects in a professional environment. 
 </p>
      <div className="aboutMeBtn">
      <Link to="/about" className='textNone'>
      <div className="btn"> About Me <span> <FaUser className="userBtnIcon"/> </span> </div>
      </Link>
      </div>
    </div>
  </section>
  {/* home section ends */}
  </>
  )
}

export default Home