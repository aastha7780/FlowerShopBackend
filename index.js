const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors = require('cors')
dotenv.config()

const app =express()
app.use(express.json())
app.use(cors())
mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDb is Connected Successfully"))
.catch((err)=>console.log("MongoDB Connection error",err))

app.get('/',(req,res)=>{
    res.send("Hello i am comming from expressjs")
})

const productRoute = require('./Routes/productsRoute')
const adminRoute = require('./Routes/adminRoute')
const userRoute = require('./Routes/userRoute')
const orderRoute = require('./Routes/orderRoute')

app.use('/api',productRoute)
app.use('/api',adminRoute)
app.use('/api',userRoute)
app.use('/api',orderRoute)



app.listen(3000,()=>{
    console.log("server is running");

    
})