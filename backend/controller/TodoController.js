const ToDoModel = require("../models/TodoModel");
const getTodos = (req, res) => {
    ToDoModel.find()
        .then((todos) => res.json(todos))
        .catch((err) => res.status(500).json({ error: err.message }));
};

const saveTodo = (req, res) => {
    const { todo } = req.body;

    ToDoModel.create({ todo })
        .then((data) => {
            console.log("saved successfully");
            res.status(201).json(data);
        })
        .catch((err) => {console.log(err)
            res.send({error:err,msg:"Something went wrong"})
        });
};

const updateTodo=(req,res)=>{
    const {id}=req.params;
    const {todo}=req.body;
    ToDoModel.findByIdAndUpdate(id, { todo }, { new: true })
    .then(() =>{
            res.send("updated successfully");
        })
        .catch((err) => {console.log(err)
            res.send({error:err,msg:"Something went wrong"})
        });
};

const deleteTodo=(req,res)=>{
    const {id}=req.params;  
    ToDoModel.findOneAndDelete({ _id: id })
    .then(() =>{
            res.send("deleted successfully");
        })
        .catch((err) => {console.log(err)
            res.send({error:err,msg:"Something went wrong"})
        });

};

module.exports = { getTodos, saveTodo, updateTodo, deleteTodo };
