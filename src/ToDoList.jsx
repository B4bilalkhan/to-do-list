import React, { useState } from 'react'
import './style.css'
const ToDoList = () => {
    const[tasks, setTasks] = useState([]);
    const[newTask, setNewTask] = useState('');

    function handleInputChange(event) {
        setNewTask(event.target.value);

    }

    function addTask(){
      if (newTask.trim() !== '') {
        setTasks(t => [...t, newTask]);
        setNewTask('');
      }
    }
    function deleteTask(index){
      const updatedTasks = tasks.filter((_, i) => i !== index);
      setTasks(updatedTasks);

    }
    function moveTaskUp(index){
      if (index > 0) {
        const updatedTasks = [...tasks];
        [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]];
        setTasks(updatedTasks);
      }
    }
    function moveTaskDown(index){
      if (index < tasks.length - 1) {
        const updatedTasks = [...tasks];
        [updatedTasks[index + 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index + 1]];
        setTasks(updatedTasks);
      }
    }


  return (
    <div className='todo-list'>
    <h1>To-Do List</h1>
    <div>
    <input 
    type="text" 
    placeholder='Add a new task'
    value={newTask}
    onChange={handleInputChange}
    />
    <button
    className='add-button'
    onClick={addTask}
    >
    Add
    </button>
    </div>
    <ol>
        {tasks.map((task, index) => (
            <li key={index}>
            <span className='task-text'>{task}</span>
            <button className='delete-button' onClick={() => deleteTask(index)}>
              Delete  
            </button>
            <button className='move-button' onClick={() => moveTaskUp(index)}>
              ☝️
            </button>
            <button className='move-button' onClick={() => moveTaskDown(index)}>
                👇
            </button>
          </li>
        ))}
    </ol>

    </div>
  );
}

export default ToDoList
