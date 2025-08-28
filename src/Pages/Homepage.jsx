import React from 'react';
// import Navbar from '../Components/Navbar';
import bgImage from '../assets/bg.png'; // ✅ Import the image

function Homepage() {
  return (
    <div>
      

      <div style={styles.container}>
        <h1>Lorem ipsum dolor sit amet consectetur adipisicing e deb</h1>

        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque sunt distinctio sapiente,<br />
          voluptas, commodi quae odio reiciendi.
        </p>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat a enim odit tempora dolor nihil magnam<br />
          molestiae, nobis laborum iure ullam plac.
        </p>

        {/* ✅ Centered Image */}
        <img
          src={bgImage}
          alt="Homepage Visual"
          style={styles.image}
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    padding: '2rem',
  },
  image: {
    marginTop: '2rem',
    maxWidth: '90%',
    height: 'auto',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
  },
};

export default Homepage;
