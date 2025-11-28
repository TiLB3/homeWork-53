import './App.css';
import {useState} from "react";
import type {TaskType} from "./types";
import Task from "./components/AddTaskFrom/Task/Task.tsx";


const App = () => {
  const [tasks, setTasks] = useState<TaskType[]>([
    {id: "101", taskDescription: "Buy Milk"},
    {id: "102", taskDescription: "Buy Meat"},
    {id: "103", taskDescription: "Buy Egg"},
  ]);

  const removeTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <>
      <div className="container">

        <div className="tasks">
          {tasks.map((task: TaskType) => (
            <Task
              key={task.id}
              taskDescription={task.taskDescription}
              onRemoveTask={() => removeTask(task.id)}
            />
          ))}
        </div>

      </div>


    </>
  )
    ;
};

export default App;
