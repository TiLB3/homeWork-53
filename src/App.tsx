import './App.css';
import {useState} from "react";
import type {TaskType} from "./types";
import Task from "./components/AddTaskFrom/Task/Task.tsx";
import AddTaskFrom from "./components/AddTaskFrom/AddTaskFrom.tsx";


const App = () => {
  const [tasks, setTasks] = useState<TaskType[]>([
    {id: 101, taskDescription: "Buy Milk"},
    {id: 102, taskDescription: "Buy Meat"},
    {id: 103, taskDescription: "Buy Egg"},
  ]);

  const removeTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  const addTask = (taskInfo: string) => {
    const tasksCopy = [...tasks];
    const task = {id: Date.now(), taskDescription: taskInfo,};
    tasksCopy.push(task);

    setTasks(tasksCopy);
  }

  return (
    <>
      <div className="container">
        <AddTaskFrom
          onSubmitForm={addTask}
        />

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
