import axios from 'axios';
import React, { useState } from 'react'
import { RxCross1 } from 'react-icons/rx';
import { baseURL } from '../utils/constant';

const PopUp = ({setShowPopUp,popUpContents,setupdateUI}) => {

  const [input,setInput]=useState(popUpContents.text);

  const updateTodo=()=>{
    axios.put(`${baseURL}/update/${popUpContents.id}`,{todo:input})
    .then((res)=>{console.log(res.data);
    setupdateUI((prevState)=>!prevState);
    setShowPopUp(false);
  })
  }
  return (
    <div className="backdrop">
      <div className="popup">
        <RxCross1 className='cross' onClick={()=>setShowPopUp(false)}/>
        <h1>update todo</h1>
        <div className="popup_input_holder">
           <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="update ToDo" 
          />
          <button onClick={updateTodo}>Update</button>
        </div>
      </div>
    </div>
  )
}

export default PopUp;