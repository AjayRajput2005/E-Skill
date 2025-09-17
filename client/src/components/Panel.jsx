import React from "react";
import Todo from "./Todo";
import Pending from "./Pending";
import Inprogress from "./Inprogress";
import Completed from "./Completed";

const Panel = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-gray-100 min-h-screen">
      <Todo />
      <Pending />
      <Inprogress />
      <Completed />
    </div>
  );
};

export default Panel;
