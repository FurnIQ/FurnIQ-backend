const express = require('express')
const app = express()
app.get('/', function(req, res) {
    res.send('Hello world')
})

app.get('/users', function(req, res){
    res.send('Here are the list of users')
})
app.post('/users', function(req, res){
    res.send('User was created')
})
app.listen(3000, function(){
    console.log('Server is running on port 3000')
})