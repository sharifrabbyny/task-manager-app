import { useEffect, useState } from "react"
import axios from "axios"

function App() {
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState("")

  const getTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks")
    setTasks(res.data)
  }

  useEffect(() => {
    getTasks()
  }, [])

  const addTask = async () => {
    if (text === "") return

    await axios.post("http://localhost:5000/tasks", {
      text: text
    })

    setText("")
    getTasks()
  }

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`)
    getTasks()
  }

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      {tasks.map((task) => (
        <div key={task._id} className="task">
          <p>{task.text}</p>
          <button onClick={() => deleteTask(task._id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default App