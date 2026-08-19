require('dotenv').config()
const express = require('express')
const app = express()
app.use(express.json());

const authRoutes = require('./routers/auth')
app.get('/', function(req, res) {
    res.send('Hello world')
})
app.use('/api/auth',authRoutes)
app.get('/users', function(req, res){
    res.send('Here are the list of users')
})
app.post('/users', function(req, res){
    res.send('User was created')
})
app.listen(3000, function(){
    console.log('Server is running on port 3000')
})