import React, { useState, useEffect } from 'react'


import TodoImg from '../assets/contract_edit_24dp_75FB4C_FILL0_wght400_GRAD0_opsz24.svg'
import Circle from '../assets/circle_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg'
import Checked from '../assets/check_circle_24dp_75FB4C_FILL0_wght400_GRAD0_opsz24.svg'

const Todo = () => {
  // Load once directly from localStorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })

  const [input, setInput] = useState('')

  // Persist on every change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (!input.trim()) {
      alert('You must write something!')
      return
    }

    setTasks([...tasks, { text: input, done: false }])
    setInput('')
  }

  const toggleTask = (index) => {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, done: !task.done } : task
      )
    )
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  return (
    <div className='bg-white px-8 py-12 rounded shadow-md w-full max-w-[540px] mx-auto mt-25 mb-20'>
      <div className='flex items-center mb-8 gap-2'>
        <h2 className='text-black text-xl'>My Todo List</h2>
        <img className='w-8 h-8' src={TodoImg} alt='' />
      </div>

      <div className='flex items-center'>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Add a new task'
          className='flex-1 rounded-xl outline-none border border-gray-300 px-4 py-2'
        />

        <button
          onClick={addTask}
          className='ml-1 bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600'
        >
          Add
        </button>
      </div>

      <ul className='mt-6 space-y-3'>
        {tasks.map((task, index) => (
          <li key={index} className='flex items-center justify-between'>
            <div
              onClick={() => toggleTask(index)}
              className='flex items-center gap-2 cursor-pointer'
            >
              <img
                src={task.done ? Checked : Circle}
                className='w-6 h-6'
                alt=''
              />

              <span
                className={task.done ? 'line-through text-gray-400' : ''}
              >
                {task.text}
              </span>
            </div>

            <span
              onClick={() => deleteTask(index)}
              className='cursor-pointer text-red-500 font-bold text-xl'
            >
              ×
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todo
