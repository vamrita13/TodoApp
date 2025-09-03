import axios from "axios";
import { AiFillEdit } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
import { baseURL } from "../utils/constant";

const ToDo = ({text,id,setupdateUI,setShowPopUp,setpopUpContents}) => {

  const deleteTodo=()=>{
    axios.delete(`${baseURL}/delete/${id}`).then((res)=>{
      console.log(res.data);
      setupdateUI((prevState)=>!prevState);
    });
  };

  const updateTode=()=>{
    setpopUpContents({text,id})
    setShowPopUp(true)
  }

  return (
    <div className='todo'>
      {text}
        <div className="icons">
            <AiFillEdit className='icon i1' onClick={updateTode}/>
            <RxCross1 className='icon i2' onClick={deleteTodo}/>
        </div>
    </div>
  )
}
export default ToDo;