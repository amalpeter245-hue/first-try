import React, { useState } from 'react';

const StateBasics = () => {
  const [name, setName] = useState('Adarshin');
  const [a, setA] = useState('');

  const inputHandler = (e) => {
    console.log(e.target.value);
    setName(e.target.value);
  };

  const submit = () => {
    setA(name);
  };

  return (
    <div>
      <h1>Welcome {a}</h1>

      <input
        className="rounded outline p-2"
        type="text"
        placeholder="Enter your Name"
        onChange={inputHandler}
      />

      <br />
      <br />

      <button
        className="bg-red-600 rounded p-2 text-white"
        onClick={submit}
      >
        Submit
      </button>
    </div>
  );
};

export default StateBasics;