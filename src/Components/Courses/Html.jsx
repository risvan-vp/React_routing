import React from 'react';
// import Navbar from '../Navbar';
import Logo from '../../assets/abc.JPG'; // Assuming you have an HTML image in assets

const Html = () => {
  return (
    <div style={styles.container}>
        {/* <Navbar/> */}
      <h1>HTML Course</h1>
      <img
        src={Logo}
        alt="HTML"
        style={styles.image}
      />
      <h2>risvan vp the author f the programing language</h2>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Pariat
        r, repudiandae impedit, officia dolorem eligendi sit et earum asperiore
        s dolores laborum soluta quasi distinctio deserunt maxime? Earum dolores rerum alias excepturi!
        
        
      </p>
    </div>
  );
};

const styles = {
  container: { maxWidth: 700, margin: '2rem auto', padding: '0 1rem' },
  image: { width: '100%', borderRadius: 8, marginBottom: 16 },
};

export default Html;
