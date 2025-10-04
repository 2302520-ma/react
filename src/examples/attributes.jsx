import React from 'react';

export function Attributes() {
  return (
    <div> 
      <h1><i>Attributes</i></h1>
      <h2><i>className</i></h2>
      <h3 className="myclass">Hello World</h3>
    </div>
  );
}

export function Attributes2() {
  const x = "myclass";
  return (
    <div>
    <h2><i>Expressions as Attributes</i></h2>
    <h3 className={x}>Hello World</h3>
    </div>
  );
}

export function Attributes3() {
  const myfunc = () => {
    alert('Hello World');
  };
  return (
    <>
        <h2><i>camelCase Event Attributes</i></h2>
        <button onClick={myfunc}>Click me</button>
    </>
  );
}

export function Attributes4() {
  const myfunc = () => {
    alert('Hello World');
  };
  return (
    <>
        <h2><i>Boolean Attributes</i></h2>
        <button onClick={myfunc} disabled>Click me</button>
    </>
  );
}