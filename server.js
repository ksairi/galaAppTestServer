const express = require('express')
    , bodyParser = require("body-parser")
    , app = express()

const STATUS_OK = "ok"
    , STATUS_ERROR = "err"
    , HASH = "##GALA2017##"


app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

app.post('/register', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
      , hash = parameters.hash
      , fullName = parameters.fullName
      , userId = parameters.userId
      , password = parameters.password

  console.log("hash:" + hash,"fullName:" + fullName, "userId:" + userId, "password:", password)
  
  response = checkHash(response, hash)
  if(response.status) {
    res.send(response)
    return
  }

  response = checkPassword(response, password)
  if(!response.status){
    response.status = STATUS_OK
    response.data = {name:"Mariano Ksairi"}
  }
  res.send(response)
})

app.post('/login', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
        , hash = parameters.hash
        , userId = parameters.userId
        , password = parameters.password

  console.log("hash:" + hash, "userId:" + userId, "password:", password)

  response = checkHash(response, hash)
  if(response.status) {
    res.send(response)
    return
  }
  
  if (userId == 32552566 && password == "ksairi123") {
    response.status = STATUS_OK
    response.data = {name:"Mariano Ksairi"}
  }
    else{
      response.status = STATUS_ERROR
      response.message = "Usuario inválido"
    }
  
  res.send(response)
})

app.post('/resetPassword', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
      , hash = parameters.hash
      , userId = parameters.userId
      , password = parameters.password

  console.log("hash:" + hash, "userId:" + userId, "password:", password)
  
  response = checkHash(response, hash)

  if(response.status) {
    res.send(response)
    return
  }

  response = checkPassword(response, password)
  if(!response.status){
    response.status = STATUS_OK
  }
  res.send(response)
})

function checkHash(response, hash) {
  if(HASH != hash){
    response.status = STATUS_ERROR
    response.message = "Cliente inválido"
  }
  return response
}

function checkPassword(response, password) {
  if(password.length < 5){
    response.status = STATUS_ERROR
    response.message = "La contraseña debe tener al menos 5 caracteres"
  }
  return response
}

app.listen(3000, () => console.log('Example app listening on port 3000!'))