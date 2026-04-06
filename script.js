const express = require("express")
const app = express()

//middlewares
// app.use(function(req,res,next){
//     console.log("Hello from middleware")
//     next()
// })

app.set("view engine","ejs")
app.use(express.static('./public'))

//Routes
// app.get('/',function(req,res){
//     res.send('Hellow World')
// })

app.get('/profile',function(req,res){
    res.send('Hello from profile')
})

//Route parameters - to make dynamic routes
app.get("/profile/:username",function(req,res){
    res.send(`Hello from ${req.params.username}`)
})

app.get('/',function(req,res){
    res.render('index')
})

app.get('/about',function(req,res){
    res.render('about')
})

app.get('/error',function(req,res){
    throw Error("Something went wrong")
})

app.use(function errorHandler (err, req, res, next) {
  if (res.headersSent) {
    return next(err)
  }
  res.status(500)
  res.render('error', { error: err })
}
)

app.listen(3000)