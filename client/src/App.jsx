import { useEffect, useState } from "react";
import axios from "axios";
import Todo from "./component/ToDo";
import { baseURL } from "./utils/constant";
import PopUp from "./component/PopUp";

const App = () => {
  const [toDos, settoDos] = useState([]);
  const [input, setInput] = useState("");
  const [updateUI, setupdateUI] = useState(false);
  const [showPopUp, setShowPopUp] = useState(false);
  const [popUpContents, setpopUpContents] = useState({});

  useEffect(() => {
    axios
      .get(`${baseURL}/get`)
      .then((res) => settoDos(res.data))
      .catch((err) => console.log(err));
  }, [updateUI]);

  const saveTodo = () => {
    axios
      .post(`${baseURL}/save`, { todo: input })
      .then((res) => {
        console.log(res.data);
        setupdateUI((prevState) => !prevState);
        setInput("");
      })
      .catch((err) => console.log(err));
  };
  return (
    <main>
      <div className="container">
        <h1 className="title">ToDo App</h1>
        <div className="input_holder">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Add a ToDo"
          />
          <button onClick={saveTodo}>Add</button>
        </div>
        <div className="list">
          {toDos.map((el) => (
            <Todo
              key={el._id}
              text={el.todo}
              id={el._id}
              setShowPopUp={setShowPopUp}
              setpopUpContents={setpopUpContents}
               setupdateUI={setupdateUI}
             
            />
          ))}
        </div>
      </div>
      {showPopUp && (
        <PopUp
          setShowPopUp={setShowPopUp}
          popUpContents={popUpContents}
          setupdateUI={setupdateUI}
        />
      )}
    </main>
  );
};

export default App;
