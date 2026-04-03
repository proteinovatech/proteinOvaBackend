import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

import { initTables } from './db/initTables.js';
import login from './routes/auth.route.js'
import supplierRoutes from './routes/supplier.route.js'
import  purchaseRoutes from './routes/purchase.route.js'
dotenv.config();
const app=express()
app.use(express.json())
app.use(cors())

app.get("/",(req,res)=>
res.send("Welcome to proteinOva "))


app.use("/", login);

app.use("/api",supplierRoutes)
app.use("/api",purchaseRoutes)
const PORT=process.env.PORT || 5000

const startServer=async()=>{
    try{
        await initTables()

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})
    }
    catch(err){
        console.log("Server failed to start",err.message)
        process.exit(1)
    }
}
startServer()



