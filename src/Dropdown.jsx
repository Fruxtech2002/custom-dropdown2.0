import { useState } from "react";
import { options } from "./Options";

const Dropdown = () => {
   const [selectedoption, setselectedoption] = useState(0);
   const [active, setactive] = useState(false);
    console.log(active)

    function handleclick(option) {
         setactive(!active)
        setselectedoption(option)      
    }

    function handleactive() {
        setactive(!active)
    }

    const shownoption = options.find(option=>option.id === selectedoption)?.item
    console.log(shownoption)

  return (
    <div className="flex justify-center mt-5">
        <div className="flex flex-col">
        <div className="flex relative items-center">
        <p className="flex border rounded-2xl w-50 p-3 h-12 mb-4 items-center">{shownoption || "Select an option"}</p>
        <button className="absolute left-40 mb-4" onClick={handleactive}>{active ? "close": "open"}</button>
        </div>
        {active === true &&
        <div className="border rounded-2xl overflow-hidden">
        {options.map((option)=>
           <div className="flex items-center border-b w-50 p-3 justify-between last:border-b-0" key={option.id} onClick={()=>{
                 setactive(!active),
                handleclick(option.id)}}>
            <p className="">{option.item}</p>
            {selectedoption === option.id && <p><img className="h-4" src="src/black_tick-removebg-preview.png"/></p>}
           </div> )}
      </div>
        }
        </div>
     
    </div>
  );
};

export default Dropdown;