const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const Task = require("./models/Task")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://sharifrabby13_db_user:Heartcrack3r,!@cluster0.lj0cnmj.mongodb.net/?appName=Cluster0")

app.get("/tasks", async (req, res) => {
  const tasks = await Task.find()
  res.json(tasks)
})

app.post("/tasks", async (req, res) => {
  const task = new Task({
    text: req.body.text
  })

  await task.save()
  res.json(task)
})

app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id)
  res.json({ message: "Task deleted" })
})

app.listen(5000, () => {
  console.log("Server running")
})