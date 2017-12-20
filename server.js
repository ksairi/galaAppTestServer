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
    response.data.timeTable = getTimeTableData()
    return
  }
  
  if (userId == "32552566" && password == "ksairi123") {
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

function getTimeTableData() {
  return(
    [{"venue":"Salon 1", 
      "rows":[
              {"time":"08:00", 
              "classes":[{"monday":"entren func"}, {"tuesday":null}, {"wednesday":"entren func"},
                  {"thursday":null}, {"friday":"entren func"}
                ]
              },
              {"time":"09:00", 
              "classes":[{"monday":null}, {"tuesday":null}, {"wednesday":"entren func"},
                  {"thursday":null}, {"friday":null}
                ]
              }
            ]
      },
      {"venue":"Salon 2", 
        "rows":[
          {"time":"08:00", 
          "classes":[{"monday":"power local"}, {"tuesday":"aero local"}, {"wednesday":null},
              {"thursday":null}, {"friday":null}
            ]
          },
          {"time":"09:00", 
          "classes":[{"monday":"ritmos latinos"}, {"tuesday":"fit combat"}, {"wednesday":null},
              {"thursday":null}, {"friday":null}
            ]
          }
        ]
      },
      {"venue":"Spinning", 
        "rows":[
          {"time":"08:00", 
          "classes":[{"monday":true}, {"tuesday":false}, {"wednesday":false},
              {"thursday":true}, {"friday":false}
            ]
          },
          {"time":"09:00", 
          "classes":[{"monday":false}, {"tuesday":false}, {"wednesday":false},
              {"thursday":true}, {"friday":true}
            ]
          }
        ]
      }
    ]
  )
}

app.listen(3000, () => console.log('Example app listening on port 3000!'))