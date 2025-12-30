import React, { useState } from "react";

const App = () => {
  const [naam, setNaam] = useState([
    {
      name: "rahul gandhi",
      id: 1,
    },
    {
      name: "Soniya ganshi",
      id: 2,
    },
    {
      name: "krish gandhi",
      id: 3,
    },
  ]);

  return (
    <div>
      {naam.map((elem) => {
        return (
          <div key={elem.id}>
            <h2>{elem.name}</h2>
            <button onClick={()=>{

              let filterData = naam.filter((val) => {
                return val.id != elem.id
              })
              setNaam(filterData)
              
            }}>Delete</button>
          </div>
        );
      })}
    </div>
  );
};

export default App;
