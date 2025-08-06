import React from "react";
import '../css/home.css'
import { Link } from "react-router-dom";

const HomeComponent=()=>{
    return(
        <div className="homepage">
            {/* navbar */}
             <nav className='navbar navbar-expand-lg navbar-dark bg-primary'>
            <div className='container'>
                <Link className='navbar-brand' to={'/'}>Attach ME</Link>
                <button className='navbar-toggler' type='button' data-bs-toogle="collapse" data-bs-target="#navbarNav">
                    <span className='navbar-toggler-icon'></span>
                </button>

                <div className='collapse navbar-collapse justify-content-end' id='navbarNav'>
                    <ul className='navbar-nav'>
                        <li className='nav-item'> <a className='nav-link' href="#about">About</a></li>
                        <li className='nav-item'><a className='nav-link' href="#cbc">CBC Curriculum</a></li>
                        <li className='nav-item'><a className='nav-link' href="#why-AttachMe">Why Us</a></li>
                        <li className='nav-item'><Link className='nav-link' to={'/login'}>Login</Link></li>
                    </ul>
                </div>
            </div>
        </nav>
        
        {/* HERE section */}
        <section>
            
        </section>
        </div>
    )
   
}
export default HomeComponent;