import React, { useState } from 'react';


const Main = () => {
  const [ myName, setMyName ] = useState("GodDaeHee") 

  function changeName() {
    /*
    myName = myName === "GodDaeHee" ? "KimDaeHee" : "GodDaeHee";
    console.log(myName);
    document.getElementById("name").indderText = myName;
    */

    setMyName(myName === "GodDaeHee" ? "KimDaeHee" : "GodDaeHee");
  }

  return (
    <div>
        <h1>안녕하세요. <span id="name">{myName}</span> 입니다.</h1>
        <button onClick={changeName}>Change</button>
    </div>
  );
};

export default Main; //다른 JS파일에서 불러올 수 있도록 내보내주기