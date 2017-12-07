const express = require('express')
    , bodyParser = require("body-parser")
    , app = express()


const STATUS_OK = "ok"
const STATUS_ERROR = "err"

app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

app.post('/register', (req, res) => {
  const response = {status:"", message:"", data:{}}
      , parameters = req.body
      , hash = parameters.hash
      , fullName = parameters.fullName
      , userId = parameters.userId
      , password = parameters.password

  console.log("hash:" + hash,"fullName:" + fullName, "userId:" + userId, "password:", password)
  response.status = STATUS_OK
  res.send(response)
})

app.post('/login', (req, res) => {
  const response = {status:"", message:"", data:{}}
      , parameters = req.body
      , hash = parameters.hash
      , userId = parameters.userId
      , password = parameters.password

  console.log("hash:" + hash, "userId:" + userId, "password:", password)
  
  if (userId == 32552566 && password == "ksairi123") {
    response.status = STATUS_OK
  }
    else{
      response.status = STATUS_ERROR
      response.message = "Usuario inválido"
    }
  
  res.send(response)
})

app.post('/resetPassword', (req, res) => {
  const response = {status:"", message:"", data:{}}
      , parameters = req.body
      , hash = parameters.hash
      , userId = parameters.userId
      , password = parameters.password

  console.log("hash:" + hash, "userId:" + userId, "password:", password)
  if(password.length < 5){
    response.status = STATUS_ERROR
    response.message = "La contraseña debe tener al menos 5 caracteres"
  }
  else {
    response.status = STATUS_OK
  }
  
  res.send(response)
})

app.listen(3000, () => console.log('Example app listening on port 3000!'))