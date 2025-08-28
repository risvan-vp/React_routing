import React from 'react';

const React11 = () => {
  return (
    <div style={styles.container}>
      <h1>React Course</h1>
      <img
        src="https://via.placeholder.com/600x300?text=React"
        alt="React"
        style={styles.image}
      />
      <p>
        Get hands-on with React, a popular JavaScript library for building dynamic user interfaces.
      </p>
    </div>
  );
};

const styles = {
  container: { maxWidth: 700, margin: '2rem auto', padding: '0 1rem' },
  image: { width: '100%', borderRadius: 8, marginBottom: 16 },
};

export default React11;
