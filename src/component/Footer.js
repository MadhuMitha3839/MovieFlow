import React from 'react';
import "../styles.css";

export default function Footer(){
    const newyear = new Date().getFullYear();
    return(
     <footer className='footer'>
       <p className='footer-text'>
        © {newyear} Moviedux - All right reserved
       </p>
     </footer>
    );
}