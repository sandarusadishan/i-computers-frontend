import { useState } from "react";

export default function Text() {
  const [count, setCount] = useState(0);

  return (
    <div className="w-full h-full | flex flex-col justify-center items-center">
      <div className="w-[400px] h-[300px] shadow-2xl flex justify-around items-center">
        <button
          className="w-[100px] h-[50px] bg-red-600 text-white"
          onClick={() => {
            console.log("decrement clicked");
            setCount(count - 1);
            console.log(count);
          }}
        >
          {" "}
          Decrement{" "}
        </button>
        <h1 className="text-2xl font-bold text-blue-600 text-center">
          {count}
        </h1>
        <button
          className="w-[100px] h-[50px] bg-blue-600 text-white"
          onClick={() => {
            console.log("increment clicked");
            setCount(count + 1);
            console.log(count);
          }}
        >
          {" "}
          Increment{" "}
        </button>
      </div>
      <div className="w-[400px] h-[300px] shadow-2xl flex flex-col justify-around items-center">
        <span className=" h-[30px] text-2xl font-bold">Off</span>
        <div className="w-full h-[50px] border flex justify-center">
          <button className="w-[100px] h-full text-white bg-red-600">off</button>
          <button className="w-[100px] h-full text-white bg-green-600">on</button>
        </div>
      </div>
    </div>
  );
}
