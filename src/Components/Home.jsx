import React,{useEffect} from 'react';
import '../assets/style/style.css';
import {Link} from 'react-router-dom';
import karthi from '../assets/Image/bookmain.jpg';
import karthi1 from '../assets/Image/bookmain1.jpg'
import karthi3 from '../assets/Image/book1.webp';
import karthi4 from '../assets/Image/book2.webp';
import karthi5 from '../assets/Image/book3.webp';

function Home(){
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

<div id="carouselExampleIndicators" class="carousel slide">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div className="carousel-item active">
      <img src={karthi} className="d-block w-100" alt="..."></img>
    </div>
    <div className="carousel-item active">
      <img src={karthi1} className="d-block w-100" alt="..."></img>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>


<div className='container'>
    <div className='row'>

        
<div className="card" style={{ width: "18rem" }}>
  <div data-aos="fade-right">
  <img src={karthi3} className="card-img-top" alt="Book image"/>
</div>
  <div className="card-body">
    <h5>NAME:VERITY</h5>
    
  </div>
</div>  

<div className="card" style={{ width: "18rem" }}>
  <div data-aos="fade-right">
  <img src={karthi4} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:THE PALACE</h5>
    
  </div>
</div>  

<div className="card" style={{ width: "18rem" }}>
  <div data-aos="fade-right">
  <img src={karthi5} className="card-img-top" alt="perfume image"/>
</div>
  <div className="card-body">
    <h5>NAME:NEVER LIE</h5>
    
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

export default Home;