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
    response.data.user = {name:"Mariano Ksairi"}
    response.data.timeTable = getTimeTableData()
    response.data.newMember = {}
    response.data.newMember.freeEntryCode = "CodigoPromo 1234"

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
  
  if (userId == "12" && password == "12") {
    response.status = STATUS_OK
    response.data.user = {name:"Mariano Ksairi"}
    response.data.timeTable = getTimeTableData()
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

app.post('/sendComments', (req, res) => {
  var response = {status:"", message:"", data:{}}
  const parameters = req.body
      , hash = parameters.hash
      , userId = parameters.userId
      , comment = parameters.comments

  console.log("hash:" + hash, "userId:" + userId, "comments:", comment)
  
  response = checkHash(response, hash)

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

app.listen(3000, () => console.log('Example app listening on port 3000!'))