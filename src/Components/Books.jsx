import React, {useEffect} from 'react';
import '../assets/style/style.css';
import {Link} from 'react-router-dom';
import karthi3 from '../assets/Image/book1.webp';
import karthi4 from '../assets/Image/book2.webp';
import karthi5 from '../assets/Image/book3.webp';
import karthi6 from '../assets/Image/book4.webp';
import karthi7 from '../assets/Image/book5.webp';
import karthi8 from '../assets/Image/book6.jpg';
import karthi9 from '../assets/Image/book7.webp';
import karthi10 from '../assets/Image/book8.webp';
import karthi11 from '../assets/Image/book9.webp';
import karthi12 from '../assets/Image/book10.webp';
import karthi13 from '../assets/Image/book11.jpg';
import karthi14 from '../assets/Image/book12.jpg';
import karthi15 from '../assets/Image/book13.webp';
import karthi16 from '../assets/Image/book14.webp';
import karthi17 from '../assets/Image/book15.webp';


function Books(){
  useEffect(()=>{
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
        
<div className='container'>
    <div className='row'>

        
<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi17} className="card-img-top" alt="Book image"/>
</div>
  <div className="card-body">
    <h5>NAME:Heart</h5>
    <p className="card-text">RATE:510</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>  

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi3} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:Verity</h5>
    <p className="card-text">RATE:710</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>  

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi4} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:The Palace</h5>
    <p className="card-text">RATE:690</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>  

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi5} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:NEVER LIE</h5>
    <p className="card-text">RATE:760</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>  

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi6} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:Courage</h5>
    <p className="card-text">RATE:210</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi7} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:THE MIRROR</h5>
    <p className="card-text">RATE:910</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi8} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:DEADLY ILLUSION</h5>
    <p className="card-text">RATE:1090</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi9} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:  THE WITCH</h5>
    <p className="card-text">RATE:810</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi10} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:THRESHING DAY</h5>
    <p className="card-text">RATE:700</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi11} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:DEATH NOTE</h5>
    <p className="card-text">RATE:910</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi12} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:A COURT</h5>
    <p className="card-text">RATE:1210</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi13} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:VIKRAMA</h5>
    <p className="card-text">RATE:410</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi14} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:IND NAVEL</h5>
    <p className="card-text">RATE:1010</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi15} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:DEATH</h5>
    <p className="card-text">RATE:1210</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>

<div className="card" style={{ width: "14rem" }}>
  <div data-aos="fade-right">
  <img src={karthi16} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:ALCHEMIST</h5>
    <p className="card-text">RATE:1390</p>
    <a href="#" class="btn btn-primary">Get Now</a>
  </div>
</div>









    </div>
</div>
        
        
        
        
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
export default Books;
