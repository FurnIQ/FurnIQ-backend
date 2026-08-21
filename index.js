require('dotenv').config()
const express = require('express')
const app = express()
app.use(express.json());
const cors = require('cors');
app.use(cors());
const authRoutes = require('./routers/authRouter');
const userRoutes = require('./routers/userRouter');
const projectRoutes = require('./routers/projectRouter')
const furnitureTypeRouter = require('./routers/furnitureTypeRouter');
app.get('/', function(req, res) {
    res.send('Hello world')
})
app.use('/api/auth',authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/furniture-types', furnitureTypeRouter);
app.get('/users', function(req, res){
    res.send('Here are the list of users')
})
app.post('/users', function(req, res){
    res.send('User was created')
})
const PORT = process.env.PORT || 3000;
app.listen(PORT, function(){
    console.log(`Server is running on port ${PORT}`);
})