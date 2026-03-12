import TaskItem from "./TaskItem";

function TaskList({ tasks, toggleTask, deleteTask }) {

  return (
    <div className="space-y-3 mt-4">
      {tasks.length === 0 && (
        <p className="text-gray-500 text-center">No tasks added yet</p>
      )}

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}

export default TaskList;