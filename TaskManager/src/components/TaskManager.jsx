import React, { useState } from 'react'
import AddTaskForm from './AddTaskForm'
import TaskList from './TaskList';

function TaskManager() {

  const [tasks, setTasks] = useState([]);

  const addTask = (taskObj) => {
    const newTask = {
      id: Date.now(),
      taskName: taskObj.taskName,
      priority: taskObj.priority,
      completed: false,
    };

    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id) => {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updated);
  };

  const deleteTask = (id) => {
    const filtered = tasks.filter((task) => task.id !== id);
    setTasks(filtered);
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div>
      <h1 className="text-center text-5xl font-bold mb-6">
        Task Manager
      </h1>

      <div className='max-w-xl p-6 mx-auto'>
        <AddTaskForm addTask={addTask} />

        <h1 className="pl-3.5 text-4xl font-bold mb-4">
          Task List
        </h1>

        <div className="my-4 text-sm text-gray-600">
          Total: {tasks.length} | Completed: {completedCount}
        </div>

        <TaskList
          tasks={tasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      </div>
    </div>
  )
}

export default TaskManager;