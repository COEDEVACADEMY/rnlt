import React from 'react';
import './Map.css';

const Map = () => {
  return (
    <div className="map-container">
      <h2 className="map-title">Our Location</h2>
      <div className="map-responsive">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d253881.9614868928!2d116.1502353!3d6.1433746!3m2!1i1024!2i768!4f13.1!2m1!1srestoran%20tuaran!5e0!3m2!1sen!2smy!4v1765422756809!5m2!1sen!2smy"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default Map;
