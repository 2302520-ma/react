import React from 'react';

export function Fruit() {
  const x = 5;
  let y = "Apple";
  if (x < 10) {
    y = "Banana";
  }

  return (
    <>
        <h1><i>If Statements</i></h1>
        <h2><i>Conditions - if statements</i></h2>
        <h3>{y}</h3>
    </>
    
  );
}

export function Fruit2 () {
  const x = 5;
  return (
    <h3>{(x) < 10 ? "Banana" : "Apple"}</h3>
  );
}
