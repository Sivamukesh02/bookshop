import React, {useEffect} from 'react';
import '../assets/style/style.css';
import {Link} from 'react-router-dom';
import karthi3 from '../assets/Image/book1.webp';
import karthi19 from '../assets/Image/APJ1.jpg';

function About(){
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
        



    <div className="about">

<div className="aboutimage">
    <div>
    <img src={karthi3} className="img-fluid" style={{padding: "20px" }}/>
    </div>

    <div>
          <h3> "Affordable Luxury."</h3>
    <p>Our journey began with a simple passion: to encapsulate memories into liquid art. By blending premium French aromatic oils with rare, sustainably sourced botanical essences, we craft unique signature scents that truly define your presence.</p>
    <p>Their first two perfumes—Haute Tobacco and Luxe Hayat—embodied their ethos of crafting bold and ever-lasting essences. The fragrances received rave reviews from connoisseurs, marking the beginning of a truly unique fine fragrance brand.</p>
    <p>We believe a fragrance is an invisible extensions of your personality. Every bottle in our collection is carefully matured to transition effortlessly from day to night, leaving a premium impression.</p>
    </div>
</div>

<div className="aboutimage">
  <div>
    <h3>Dr. APJ Abdul Kalam: The Missile Man and India's Dream Visionary</h3>
    <p>Dr. APJ Abdul Kalam, fondly remembered as the "People's President," remains one of the most revered and inspiring icons in modern Indian history. Born into a humble family in Rameswaram, Tamil Nadu, his extraordinary journey from selling newspapers to becoming India’s 11th President is a testament to the power of hard work, perseverance, and dedication. As a brilliant scientist and administrator, he played a pivotal role in developing India's military missile systems and civilian space programmes, earning him the prestigious title of the "Missile Man of India." Beyond his monumental achievements in science, Dr. Kalam's true passion lay in nurturing young minds. He traversed the nation, interacting with millions of students and igniting their imaginations with his famous call to "Dream, Dream, Dream." Known for his profound simplicity, immaculate integrity, and deep humanitarian values, he dedicated his life to education until his very last breath. This website is deeply inspired by Dr. Kalam's vision of empowering the youth through knowledge, reading, and self-belief, aiming to carry forward his legacy of learning to the next generation.</p>
    <h3>The Teacher of the Nation and His Literary Legacy</h3>
    <p>Beyond his identity as a scientist and statesman, Dr. APJ Abdul Kalam was a profound thinker, a prolific writer, and, above all, a teacher at heart. He firmly believed that books and reading are the ultimate catalysts for personal growth and national transformation. Through his bestselling books, such as Wings of Fire, Ignited Minds, and India 2020, he mapped out a clear blueprint for transforming India into a developed nation driven by technology, moral values, and youth empowerment. Dr. Kalam spent his post-presidency years doing what he loved most—teaching and sharing knowledge at various prestigious universities. His life demonstrated that true leadership is defined by humility, continuous learning, and selfless service to humanity. By dedicating his entire life to the pursuit of knowledge, he became a universal role model whose teachings transcend borders and generations. This platform embraces his core philosophy that an educated and inspired mind is the most powerful weapon on earth, striving to provide resources that kindle the same flame of curiosity and ambition in readers today.</p>
  </div>
  <div>
    <img src={karthi19} className="img-fluid" style={{padding: "20px" }}/>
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
export default About;

