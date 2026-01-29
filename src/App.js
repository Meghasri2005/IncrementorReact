import { useState } from "react";
import "./App.css";

function App() {

  const[count,setCount]=useState(0);
  function decrementHandler(){
    setCount(count-1);
  }
   function incrementHandler(){
    setCount(count+1);
  }
  function resetHandler(){
    setCount(0);
  }
  return (
    <div className="w-[100vw] h-[100vh] flex justify-center items-center flex-col gap-6 bg-slate-700" >
      <div className="h-[30px] text-rose-50 text-xl p-2">
        increment and decrement
      </div>
      <div className="bg-slate-50 border-spacing-0 flex font-bold justify-center w-[225px] p-2 m-2 rounded-sm gap-6">
          <button className="border-r-2 text-4xl border-slate-900 flex items-center justify-center w-[50px]" onClick={decrementHandler}>-</button>
          <div className=" flex items-center justify-center w-[50px] text-3xl">{count}</div>
          <button className=" text-3xl border-l-2 border-slate-900 align-middle w-[50px]" onClick={incrementHandler}>+</button>
      </div>

      <div className="bg-blue-500 text-white w-[100px] text-lg flex justify-center cursor-pointer"onClick={resetHandler}>Reset</div>
    </div>
  );
}

export default App;
