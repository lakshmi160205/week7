import React from 'react'
import { useForm } from 'react-hook-form'

function AddTaskForm({ addTask }) {

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const submitForm = (taskObj) => {
    addTask(taskObj)
    reset()
  }

  return (
    <div>
      <h1 className="pl-3.5 text-4xl font-bold mb-4">
        Add Task
      </h1>

      <form onSubmit={handleSubmit(submitForm)}>

        <div className="m-3.5">
          <input
            type="text"
            placeholder="Add Task"
            {...register("taskName", {
              required: "Task is required",
              minLength: {
                value: 3,
                message: "Minimum 3 characters required"
              }
            })}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg 
                       focus:outline-none focus:border-blue-500"
          />

          {errors.taskName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.taskName.message}
            </p>
          )}
        </div>

        <div className="m-3.5">
          <select
            {...register("priority", {
              required: "Priority is required"
            })}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg 
                       focus:outline-none focus:border-blue-500"
          >
            <option value="">Select Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          {errors.priority && (
            <p className="text-red-500 text-sm mt-1">
              {errors.priority.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 m-3 
                     rounded-lg shadow-md 
                     hover:bg-blue-700 
                     transition duration-300"
        >
          Add
        </button>

      </form>
    </div>
  )
}

export default AddTaskForm;