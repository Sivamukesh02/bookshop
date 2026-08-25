import React, {useEffect} from 'react';
import '../assets/style/style.css';
import {Link} from 'react-router-dom';
function Contact(){
      useEffect(() =>{
            AOS.init({
              duration: 1000,
              once: true,
            });
          },[]);
      return(
       <>
               <div data-aos="zoom-out-down">
       <div className='navbar'>
               <nav className="navbar navbar-expand-lg bg-body-tertiary">
         <div className="container-fluid">
           <a className="navbar-brand" href="#">EPIC BOOKS</a>
           <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
             <span className="navbar-toggler-icon"></span>
           </button>
           <div className="collapse navbar-collapse" id="navbarNav">
             <ul className="navbar-nav">
               <li className="nav-item">
                 <Link class="nav-link" to="/">Home</Link>
               </li>
               <li className="nav-item">
                 <Link class="nav-link" to="/about">About</Link>
               </li>
               <li className="nav-item">
                 <Link class="nav-link" to="/books">Books</Link>
               </li>
               <li className="nav-item">
                 <Link class="nav-link" to="/contact">Contact</Link>
               </li>
             </ul>
           </div>
         </div>
       </nav>
       </div>
       </div>
       <hr></hr>
       
       
       <form className="forms">

        <div data-aos="fade-left">
<h1 style={{ textalign:"center", margintop: "20px", padding: "10px", color: "black"}}>PERFUME
    </h1>
    </div>


<div data-aos="flip-left">
    <div className="form">
        <label>Full Name:</label>
        <input type="text" placeholder="Enter your full name"/>
    </div></div>

    <div data-aos="flip-left">
    <div className="form">
        <label>E mail:</label>
        <input type="text" placeholder="Enter Your address"/>
    </div></div>


<div data-aos="flip-left">
    <div className='form'>
        <label>Mobile Number:</label>
        <input type="tel" placeholder="Enter Your phone number"/>
    </div></div>


    

<div data-aos="flip-left">
    <div className="form">
        <label>Feedback</label>
        <input class="form1"  type="text" rows="5" placeholder="text.."/>
    </div>
</div>
    
<div data-aos="flip-up">
    <div className="form">
        <button type="Submit" class="Submit-btn">Confirm to Send</button>
    </div></div>


</form>


       
       <hr></hr>
       
       <footer className='footer'>
       
         
         <div className='foot'>
           <h4>EPIC BOOKS</h4>
           <p>Home</p>
           <p>About</p>
           <p>Contact</p>
           <p>Books</p>
       </div>
       <div className='foot'>
           <h4>BOOKS</h4>
           <p>"Find Your Knowledge."</p>
           <p>"Read-More.Learn-More."</p>
           <p>"Books an Emotions."</p>
         </div>
       
         <div className='foot'>
           <h4>Policies</h4>
           <p>Privacy Policy</p>
           <p>Terms of use</p>
           <p>Home Delivery Policy</p>
           <p>Secure Shopping</p>
       </div>
        <div className='foot'>
               <div className='footlogin'>
               <h4>Login</h4>
           <p><input type='text' name='text' placeholder='Your Email'/></p>
           <p><button type="button" class="btn btn-warning bg-warning">Submit</button></p>
       </div>
         </div>
         
       </footer>
       
       <div className='foot1' style={{ padding:"10px", backgroundColor:"black", color:"white"}}>
           <p>@2026 EPIC BOOKS SHOP. All Rights Reserved. Designed by You.</p>
         </div>
       
       
       </>
    );
}
export default Contact;
