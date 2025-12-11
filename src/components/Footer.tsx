import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

function Footer() {
  return (
    <div className='footer-container'>
      <div className='footer-info'>
        <h2>Nasi Lemak Tuaran</h2>
        <p><strong>Address:</strong> Pantai Dalit Tuaran Kampung Terayung, 89208 Tuaran, Sabah</p>
        <p><strong>Hours:</strong> Open &middot; Closes 2 PM &middot; Reopens 4 PM</p>
        <p><strong>Phone:</strong> 014-400 5008</p>
        <p><strong>Service options:</strong> Outdoor seating &middot; Kids' menu</p>
      </div>
      <div className='footer-links'>
        <div className='footer-link-wrapper'>
          <div className='footer-link-items'>
            <h2>About Us</h2>
            <Link to='/'>How it works</Link>
            <Link to='/'>Testimonials</Link>
            <Link to='/'>Careers</Link>
            <Link to='/'>Investors</Link>
            <Link to='/'>Terms of Service</Link>
          </div>
          <div className='footer-link-items'>
            <h2>Contact Us</h2>
            <Link to='/'>Contact</Link>
            <Link to='/'>Support</Link>
            <Link to='/'>Destinations</Link>
            <Link to='/'>Sponsorships</Link>
          </div>
        </div>
        <div className='footer-link-wrapper'>
          <div className='footer-link-items'>
            <h2>Social Media</h2>
            <Link to='/'>Instagram</Link>
            <a href='https://www.facebook.com/p/Restaurant-Sedap-Tuaran-100057683340130/' target='_blank' rel='noopener noreferrer'>Facebook</a>
            <Link to='/'>Youtube</Link>
            <Link to='/'>Twitter</Link>
          </div>
        </div>
      </div>
      <section className='social-media'>
        <div className='social-media-wrap'>
          <div className='footer-logo'>
            <Link to='/' className='social-logo'>
              <img src={logo} alt='Nasi Lemak Tuaran Logo' />
            </Link>
          </div>
          <small className='website-rights'>Nasi Lemak Tuaran © 2024</small>
          <div className='social-icons'>
            <a
              className='social-icon-link facebook'
              href='https://www.facebook.com/p/Restaurant-Sedap-Tuaran-100057683340130/'
              target='_blank'
              aria-label='Facebook'
            >
              <i className='fab fa-facebook-f' />
            </a>
            <Link
              className='social-icon-link instagram'
              to='//'
              target='_blank'
              aria-label='Instagram'
            >
              <i className='fab fa-instagram' />
            </Link>
            <Link
              className='social-icon-link youtube'
              to='//'
              target='_blank'
              aria-label='Youtube'
            >
              <i className='fab fa-youtube' />
            </Link>
            <Link
              className='social-icon-link twitter'
              to='//'
              target='_blank'
              aria-label='Twitter'
            >
              <i className='fab fa-twitter' />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Footer;
