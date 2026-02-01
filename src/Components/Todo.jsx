import React, { useState, useEffect } from 'react'


import TodoImg from '../assets/contract_edit_24dp_75FB4C_FILL0_wght400_GRAD0_opsz24.svg'
import Circle from '../assets/circle_24dp_CCCCCC_FILL1_wght400_GRAD0_opsz24.png'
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
      return
    }

    setTasks([...tasks, { text: input, done: false }])
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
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
    <div className='bg-white/10 backdrop-blur-lg border border-white/20 px-8 py-12 rounded-2xl shadow-2xl w-full max-w-[540px] mx-auto mt-25 mb-20 text-white animate-[fadeInUp_0.5s_ease-out]'>
      <div className='flex items-center mb-8 gap-3'>
        <img className='w-8 h-8 drop-shadow-md' src={TodoImg} alt='' />
        <h2 className='text-3xl font-bold tracking-wide drop-shadow-md'>My Todo List</h2>
      </div>

      <div className='flex items-center bg-white/20 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-white/50 transition-all'>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Add a new task...'
          className='flex-1 bg-transparent px-5 py-3 outline-none text-white placeholder-white/60 text-lg'
        />

        <button
          onClick={addTask}
          className='bg-orange-500 hover:bg-orange-600 active:scale-95 text-white px-6 py-3 font-semibold transition-all duration-200 cursor-pointer h-full'
        >
          ADD
        </button>
      </div>

      <ul className='mt-8 space-y-4'>
        {tasks.map((task, index) => (
          <li key={index} className='flex items-center justify-between bg-white/5 hover:bg-white/10 p-4 rounded-xl transition-all duration-300 group animate-[fadeInUp_0.3s_ease-out_forwards]' style={{ animationDelay: `${index * 0.05}s` }}>
            <div
              onClick={() => toggleTask(index)}
              className='flex items-center gap-3 cursor-pointer flex-1'
            >
              <img
                src={task.done ? Checked : Circle}
                className={`w-7 h-7 transition-transform duration-300 ${task.done ? 'scale-110' : 'group-hover:scale-110'}`}
                alt=''
              />

              <span
                className={`text-lg transition-all duration-300 ${task.done ? 'line-through text-white/50' : 'text-white'}`}
              >
                {task.text}
              </span>
            </div>

            <span
              onClick={() => deleteTask(index)}
              className='cursor-pointer text-white/60 hover:text-red-400 font-bold text-2xl px-2 transition-colors hover:scale-110'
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
