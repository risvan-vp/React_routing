import React from 'react';
import pimage from '../../assets/html.jpeg'; // Assuming you have an HTML image in assets


const Python = () => {
  return (
    <div style={styles.container}>
      <h1>Python Course</h1>
      <img
        src={pimage}
        alt="Python"
        style={styles.image}
      />
      <p>
        Learn Python programming from basics to advanced concepts including data structures and algorithms.
      </p>
    </div>
  );
};

const styles = {
  container: { maxWidth: 700, margin: '2rem auto', padding: '0 1rem' },
  image: { width: '100%', borderRadius: 8, marginBottom: 16 },
};

export default Python;
