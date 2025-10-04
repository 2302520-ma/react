import React from 'react';

export function Expression(){
  return (
    <>
      <h1><i>Expressions</i></h1>
      <h3>My car</h3>
      <p>It has {218 * 1.36} horsepower</p>
    </>
  );
}

export function Expression2() {
  const hp = 218 * 1.36; 

  return (
    <>
      <h2><i>Variable</i></h2>
      <h3>My car</h3>
      <p>It has {hp} horsepower</p>
    </>
  );
}

function kwtohp(kw) {
  return kw * 1.36;
}

export function Expression3() {
  return (
    <>
      <h2><i>Function Calls</i></h2>
      <h3>My car</h3>
      <p>It has {kwtohp(218)} horsepower</p>
    </>
  );
}

export function Expression4() {
  const myobj = {
    name: "Fiat",
    model: "500",
    color: "white"
  };
  return (
    <>
      <h2><i>Object Properties</i></h2>
      <h3>My car is a {myobj.color} {myobj.name} {myobj.model}</h3>
    </>
  );
}