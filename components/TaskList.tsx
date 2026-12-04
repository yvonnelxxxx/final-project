// Tasks List Feature - Lucca
import { useState } from "react";
import styled from "styled-components";


// Div to contain the task list
const TaskContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;
    font-size: calc(10px + 1vw);
    flex-wrap: wrap;
    background-color: #FDF5E6;
    padding: 10px 20px;
    width: 700px;
    border-radius: 20px;
    color: #A65D73;
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
`;

// Input Bar Style
const TaskInput = styled.input`
    padding: 10px;
    border: 1px solid #A65D73;
    border-radius: 5px;
    width: 90%;
    max-width: 700px;
    box-sizing: border-box;
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
`;

// Button Styling
const AddButton = styled.button`
    background-color: #191970;
    color: white;
    border: none;
    border-radius: 5px;
    padding: 10px;
    margin: 10px;
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
`;

// Item Styling
const TaskItem = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px;
    text-align: left;
`;


export default function TaskList() {
    const [task, setTask] = useState(""); //Stores task input
    const [tasks, setTasks] = useState<string[]>([]); //Updates the list of tasks

    function addTask() { //Adds a new task to the list
        if (task.trim() === "") return; //Avoids empty tasks

        setTasks([...tasks, task]); //adds the new task
        setTask(""); //Clears the input
    }

    return (
        <TaskContainer>
            <h2>Tasks</h2>

            {/* Updates the task state */}
            <TaskInput
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter a task"
            />

            {/* Button for adding the task*/ }
            <AddButton onClick={addTask}>
                Add Task
            </AddButton>


            {/* Maps out the list with a checkbox */}
            {tasks.map((item, index) => (
                <TaskItem key={index}>
                    <input type="checkbox" />
                    {item}
                </TaskItem>
            ))}
        </TaskContainer>
    );
}