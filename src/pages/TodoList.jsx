import React, { useEffect, useState } from 'react'
import userUserStore from '../stores/userStore'
import axios from 'axios'

function TodoList() {

  const hoverStyles = "transition-all duration-150 active:translate-y-1 active:shadow-inner hover:scale-110 active:scale-95 cursor-pointer"
  const headerStyles = 'text-4xl bg-stone-700 p-4 pl-6 py-3 mx-2 rounded-xl text-white'
  const flexBox = 'flex flex-col justify-center items-center h-screen'
  const formStyles = 'flex flex-col justify-center bg-gray-800 w-150 p-9 rounded-xl'



  const [user, setUser] = useState([])
  const [formData, setFormData] = useState({
    content: ''
  })

  const token = userUserStore((state) => state.token)
  // console.log(token)

  const hdlChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const hdlSubmit = async (e) => {
    e.preventDefault()
    const resp = await axios.post('https://drive-accessible-pictures-send.trycloudflare.com/todos/13', formData)
    console.log(resp.data)
  }

  useEffect(() => {
    fetchUser()
  }, [])

  async function fetchUser() {
    try {
      const res = await axios.get("https://drive-accessible-pictures-send.trycloudflare.com/todosv2",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
      // console.log("res", res)
      setUser(res.data)
    } catch (error) {
      // console.log(error)
    }
  }
  // const {data} = res
  // console.log(user)

  return (
    <div>
      <p className={headerStyles}>To do list Page</p>
      <div className={flexBox}>
        <form onSubmit={hdlSubmit} className={formStyles}>
          <h1 className='text-4xl font-bold text-white mb-6'>My Todo</h1>
          <div className='flex justify-between gap-4'>
            <input type="text"
              placeholder='new task'
              name='content'
              value={formData.content}
              onChange={hdlChange}
              className='text-gray-300 w-full pl-2'
            />

            <button className={`${hoverStyles}  bg-blue-400 rounded-2xl px-5 py-1 text-white font-bold`}>Add</button>
          </div>
          <hr className='border-gray-300 my-3' />

          {user.map((el) => (
            <div key={el.content} className='flex justify-between mt-3'>
              <div className='flex items-center'>
                <input type='checkbox'
                  defaultChecked={el.isdone}
                  className={hoverStyles} />,
                <p className='text-white ml-3'>{el.content}</p>
              </div>

              <div>
                <button className={`${hoverStyles} px-4 py-1 bg-gray-700 rounded-2xl w-15 mx-4 text-white`}>Edit</button>
                <button className={`${hoverStyles} text-2xl text-white`}>x</button>
              </div>
            </div>
          ))}
        </form>
      </div>
    </div>
  )
}

export default TodoList