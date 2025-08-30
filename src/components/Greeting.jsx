
import React from 'react';

const Greeting = ({ name }) => {
  const style = {
    backgroundColor: '#6dd8a1ff', // light green
    padding: '1rem',
    borderRadius: '0.5rem',
    textAlign: 'center'
  };

  return (
    <div style={style} className="text-xl font-semibold text-green-800">
      Hello, {name}!
    </div>
  );
};

export default Greeting;
