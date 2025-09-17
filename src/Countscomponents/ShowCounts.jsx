import React from "react";
import { useSelector } from "react-redux";

const ShowCounts = () => {
  const count = useSelector((state) => state.counter.counter);
  return (
    <div>
      <div>
        <h1>Counts are : {count}</h1>
      </div>
    </div>
  );
};

export default ShowCounts;
