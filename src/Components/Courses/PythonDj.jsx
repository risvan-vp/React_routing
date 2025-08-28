import React from 'react';

const PythonDj = () => {
  return (
    <div style={styles.container}>
      <h1>Django Course</h1>
      <img
        src="https://via.placeholder.com/600x300?text=Django"
        alt="Django"
        style={styles.image}
      />
      <p>
        Master Django, a powerful Python web framework to build secure and maintainable web applications.
      </p>
    </div>
  );
};

const styles = {
  container: { maxWidth: 700, margin: '2rem auto', padding: '0 1rem' },
  image: { width: '100%', borderRadius: 8, marginBottom: 16 },
};

export default PythonDj;
