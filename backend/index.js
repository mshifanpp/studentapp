//import express
var cors = require('cors')
const express = require("express")
require('./connection')
var studentModel = require('./model/student')
//create an express app
const app = express()
//middleware
app.use(express.json())
app.use(cors())
//api creation

app.get('/sample', (req, res) => {
  res.send('iam a backend server')
})
app.post('/add', (req, res) => {
    studentModel(req.body).save()
    res.send('data added')

})
//view api
app.get('/view', async (req, res) => {
    let data = await studentModel.find()
    res.send(data)
})
//delete api
app.delete('/delete/:id', async (req, res) => {
 await studentModel.findByIdAndDelete(req.params.id)
    res.send("data deleted ")
})
//update api
app.put('/update/:id', async (req, res) => {
    let data = await studentModel.updateOne({_id:req.params.id},{$set:req.body})
    res.send("data updated ")
})
//port setting
app.listen(3004, () => {
  console.log('Server is running on http://localhost:3004')
})
