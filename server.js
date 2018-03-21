const express = require('express')
    , bodyParser = require("body-parser")
    , app = express()

const STATUS_OK = "ok"
    , STATUS_ERROR = "err"
    , TOKEN = 'Bearer ' + Buffer.from('##GALA2018##').toString('base64')


app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

app.post('/register', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
      , fullName = parameters.fullName
      , userId = parameters.userId
      , password = parameters.password
      , notificationsToken = parameters.notificationsToken

  console.log("token:" + req.get('Authorization'),"fullName:" + fullName, "userId:" + userId, "password:", password, "notificationsToken:", notificationsToken)
  
  response = checkApiAccessToken(response, req.get('Authorization'))
  if(response.status) {
    res.send(response)
    return
  }

  response = checkPassword(response, password)
  if(!response.status){
    response.status = STATUS_OK
    response.data.userData = {name:"Mariano Ksairi"}
    response.data.userData.newMember = {}
    response.data.userData.newMember.freeEntryCode = "CodigoPromo 1234"
    response.data.timetable = getTimeTableData()
    response.data.routines = getRoutinesData()
    response.data.notifications = getNotificationsData()
  }
  res.send(response)
})

app.post('/login', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
        , userId = parameters.userId
        , password = parameters.password
        , notificationsToken = parameters.notificationsToken

  console.log("token:" + req.get('Authorization'), "userId:" + userId, "password:", password, "notificationsToken:", notificationsToken)

  response = checkApiAccessToken(response, req.get('Authorization'))
  if(response.status) {
    res.send(response)
    return
  }
  
  if (userId == "12" && password == "12") {
    response.status = STATUS_OK
    response.data.userData = {name:"Mariano Ksairi"}
    response.data.timetable = getTimeTableData()
    response.data.routines = getRoutinesData()
    response.data.notifications = getNotificationsData()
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
      , userId = parameters.userId
      , password = parameters.password

  console.log("token:" + req.get('Authorization'), "userId:" + userId, "password:", password)
  
  response = checkApiAccessToken(response, req.get('Authorization'))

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

app.post('/sendComments', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
      , userId = parameters.userId
      , comment = parameters.comments

  console.log("token:" + req.get('Authorization'), "userId:" + userId, "comments:", comment)
  
  response = checkApiAccessToken(response, req.get('Authorization'))

  if(response.status) {
    res.send(response)
    return
  }

  response = checkComment(response, comment)
  if(!response.status){
    response.status = STATUS_OK
  }
  
  res.send(response)
})

app.post('/hasReadNotification', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
      , userId = parameters.userId
      , notificationId = parameters.notificationId

  console.log("function:hasReadNotification", "token:" + req.get('Authorization'), "userId:" + userId, "notificationId:", notificationId)
  
  response = checkApiAccessToken(response, req.get('Authorization'))

  if(response.status) {
    res.send(response)
    return
  }
  
  response.status = STATUS_OK
  
  res.send(response)
})

app.post('/hasReceivedNotification', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
      , userId = parameters.userId
      , notificationId = parameters.notificationId

  console.log("function:hasReceivedNotification", "token:" + req.get('Authorization'), "userId:" + userId, "notificationId:", notificationId)
  
  response = checkApiAccessToken(response, req.get('Authorization'))

  if(response.status) {
    res.send(response)
    return
  }
  
  response.status = STATUS_OK
  
  res.send(response)
})

app.post('/fetchUserData', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
      , userId = parameters.userId

  console.log('function:fetchUserData, userId: ' + userId)
  response = checkApiAccessToken(response, req.get('Authorization'))

  if(response.status) {
    res.send(response)
    return
  }
  
  response.status = STATUS_OK
  response.data.notifications = getNotificationsData()
  response.data.routines = getRoutinesData()
  response.data.timetable = getTimeTableData()
  res.send(response)
})

function checkApiAccessToken(response, token) {
  if(TOKEN != token){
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

function checkComment(response, comment){
  if(!comment || comment.length == 0){
    response.status = STATUS_ERROR
    response.message = "Comentario inválido"
  }
  return response
}

function getTimeTableData() {
  return(
    [{"venue":"Salon 1", 
      "rows":[
              {"time":"08:00", 
              "classes":["entren func", null, "entren func",
                  null, "entren func", null
                ]
              },
              {"time":"09:00", 
              "classes":[null, null, "entren func",
                  null, null, "entren func"
                ]
              }
            ]
      },
      {"venue":"Salon 2", 
        "rows":[
          {"time":"08:00", 
          "classes":["power local", "aero local", null,
              null, null, "aero local"
            ]
          },
          {"time":"09:00", 
          "classes":["ritmos latinos", "fit combat", null,
              null, null, null
            ]
          }
        ]
      },
      {"venue":"Spinning", 
        "rows":[
          {"time":"08:00", 
          "classes":["x", "", "",
              "x", "", ""
            ]
          },
          {"time":"09:00", 
          "classes":["", "", "",
              "x", "x", ""]
          }
        ]
      },
      {"venue":"Kung Fu", 
        "rows":[
          {"time":"11:00", 
          "classes":["x", "", "",
              "x", "", ""
            ]
          },
          {"time":"15:00", 
          "classes":["", "", "",
              "x", "x", ""]
          }
        ]
      }
    ]
  )
}

function getRoutinesData(){
  return(
    [{key:1, description:"Rutina Principiante", isActive:false, dateFrom:"23/04/2016", 
      dateTo:"23/05/2016", professor:"Ariel Dominguez", 
      exercises:[
        {name:"Triceps", order:1, type:2, series:null, repetitions:null, minutes:1}, 
        {name:"Biceps", order:2, type:1, series:3, repetitions:2, minutes:null}]
      },
      {key:2, description:"Rutina Avanzado", isActive:true, dateFrom:"23/04/2018", 
      dateTo:"23/05/2018", professor:"Ariel Fernandez", 
      exercises:[
        {name:"Triceps", order:1, type:1, series:7, repetitions:4, minutes:null}, 
        {name:"Gluteos", order:2, type:2, series:null, repetitions:null, minutes:3},
        {name:"Cinta", order:3, type:2, series:null, repetitions:null, minutes:20}]
      }
    ]
  )
}

function getNotificationsData(){
  return (
    [ {key:1, title:"Un mes gratis trayendo un amigo", body:"Trae un amigo y disfruta un mes gratis de GALA", unRead:true, data:{}},
      {key:2, title:"Una semana gratis si cumplis en Febrero", body:"Veni a GALA y mostranos tu DNI y entras gratis por una semana!", data:{}}
    ]
  )
}

app.listen(3000, () => console.log('Example app listening on port 3000!'))