import React from 'react'
import '../componentStyles/Footer.css'
import {Phone,Mail, GitHub, LinkedIn, YouTube, Instagram} from '@mui/icons-material'

function Footer() {
  return (
    <footer className="footer">
       <div className="footer-container">
        {/* Section1 */}
        <div className="footer-section contact">
            <h3>Contact Us</h3>
            <p><Phone fontSize='small'/>Phone:+91 2323432345</p>
            <p><Mail fontSize='small'/>Email:-arghyadeeppatra5@gmail.com</p>
        </div>

        {/* Section 2 */}
        <div className="footer-section social">
            <h3>follow me</h3>
            <div className="social-links">
                <a href="https://github.com/ARGHYADEEP-PATRA" target='_blank'>
                    <GitHub className='social-icon'/>
                </a>

                <a href="https://www.linkedin.com/in/arghyadeep-patra-24abb3225/" target='_blank'>
                    <LinkedIn className='social-icon'/>
                </a>
                <a href="https://www.youtube.com" target='_blank'>
                    <YouTube className='social-icon'/>
                </a>
                <a href="https://www.linkedin.com/in/arghyadeep-patra-24abb3225/" target='_blank'>
                    <Instagram className='social-icon'/>
                </a>
            </div>
        </div>

        {/* Section 3 */}
        <div className="footer-section about">
            <h3>About</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto illo pariatur aliquid sed neque numquam modi fugiat commodi dolorum consectetur, labore perferendis. Earum fugit adipi</p>
        </div>
       </div>

       <div className="footer-bottom">
        <p>&copy; 2025 arghyacoading . All rights reserved</p>
       </div>
    </footer>
  )
}

export default Footer