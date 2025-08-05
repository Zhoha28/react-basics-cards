import React, { useEffect, useState } from "react";

const Card = (props) => {
  const [hasLiked, setHasLiked] = useState(false);
  const [count , setCount] = useState(0);

  useEffect(() => {
      console.log(`${props.title} has been liked!`);
  }, [hasLiked]);


  //
  // // runs only once
  // useEffect(() => {
  //     console.log("hey")
  // },[])

  return (
    <div className="card" onClick={() => setCount(count + 1)}>
      <h2>{props.title}</h2>
      <p>{props.description}</p>
      <button onClick={() => setHasLiked(!hasLiked)}>
        {hasLiked ? "❤️" : "🤍"}
      </button>
      <p>Likes Count: {count ? count : null}</p>
    </div>
  );
};

const App = () => {
  return (
    <div className="card-container">
      <Card
        title="Inception"
        description="A thief who steals corporate secrets through dream-sharing technology gets a chance at redemption."
      />
      <Card
        title="The Grand Budapest Hotel"
        description="A whimsical tale of a concierge and a lobby boy in a famous European hotel during the 1930s."
      />
      <Card
        title="Everything Everywhere All At Once"
        description="An unlikely hero must channel her new powers to fight bizarre multiverse threats and save existence."
      />
    </div>
  );
};

export default App;
