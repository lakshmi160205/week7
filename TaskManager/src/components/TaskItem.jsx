function TaskItem({ task, toggleTask, deleteTask }) {

  let { id, taskName, priority, completed } = task;

  return (
    <div className="flex justify-between items-center bg-white shadow-md rounded-xl p-4 mb-3 hover:shadow-lg transition">

      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => toggleTask(id)}
          className="w-5 h-5 accent-blue-500 cursor-pointer"
        />

        <div>
          <p className={`text-lg font-medium ${completed ? "line-through text-gray-400" : "text-gray-800"}`}>
            {taskName}
          </p>

          <span
            className={`text-xs px-2 py-1 rounded-full 
              ${priority === "High" ? "bg-red-100 text-red-600" : ""}
              ${priority === "Medium" ? "bg-yellow-100 text-yellow-600" : ""}
              ${priority === "Low" ? "bg-green-100 text-green-600" : ""}
            `}
          >
            {priority}
          </span>
        </div>
      </div>

      <button
        onClick={() => deleteTask(id)}
        className="p-2 hover:bg-red-100 rounded-full transition"
      >
        <img
          src="https://icons.veryicon.com/png/o/commerce-shopping/soft-designer-online-tools-icon/delete-77.png"
          alt="delete"
          className="w-5 h-5"
        />
      </button>
    </div>
  );
}

export default TaskItem;