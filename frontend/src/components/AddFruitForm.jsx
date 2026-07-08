import React, { useState } from "react";

const AddFruitForm = ({ addFruit }) => {
  const [fruitName, setFruitName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (fruitName.trim()) {
      addFruit(fruitName);
      setFruitName("");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={fruitName}
          onChange={(e) => setFruitName(e.target.value)}
          placeholder="Enter Fruit Name"
        />
        <button type="submit">Add Fruit</button>
      </form>
    </div>
  );
};

export default AddFruitForm;