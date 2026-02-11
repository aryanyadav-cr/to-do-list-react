import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton'; 
import './input.css';

export default function Input() {
    const [task, settask] = useState([{ id: uuidv4(), task: "Learn React", inDone: false }]);
    const [newtodo, setnewtodo] = useState("");

    let updatetodo = (event) => {
        setnewtodo(event.target.value);
    }

    let addtodo = () => {
        if (!newtodo) return;
        
        let todoob = { id: uuidv4(), task: newtodo, inDone: false };
        settask([...task, todoob]);
        setnewtodo(""); 
    }

    let deleteTask = (id) => {
        settask((preTodos) => preTodos.filter((todo) => todo.id !== id));
    };
    
    return (
        <div className="box1">
            <h2>To-Do-List</h2>
            <div className="box2">
            <input 
                type="text" 
                placeholder="enter your task" 
                value={newtodo} 
                onChange={updatetodo} 
            />
            
            <Button variant="contained" onClick={addtodo}>Add Task</Button>
            </div>
            <ul className="list">
                {task.map((item) => (
                    <li key={item.id}>
                        {item.task}
                        &nbsp;&nbsp;
                        <IconButton aria-label="delete" onClick={() => deleteTask(item.id)}>
                            <DeleteIcon />
                        </IconButton>
                    </li>
                ))}
            </ul>
        </div>
    )
}