import cors from "cors";
import express from "express";
import pdfRoute from './pdfRouter.js';
import quastionRouter from "./quastion.js";
import pdfnamesRouter from "./getpdfnameRouter.js";
import pool from "./postgress.js";
import pdf from "./getpdffullRouter.js";
import os from "os";
import { configDotenv } from "dotenv";

env.config()
const app=express()
const port=env.process.PORT


app.use(cors({
    origin:true,
    credentials:true
}))
app.use('/my-uploads',express.static('my-uploads'))
app.use(express.json())
app.use('/auth',pdfRoute)
app.use('/auth',pdfnamesRouter)
app.use('/auth',quastionRouter)
app.use('/auth',pdf)

async function checkdb(){
    if (pool){
        try {
            await pool.query('SELECT NOW()')
            app.listen(port,()=>{
    console.log(`port open on port N:${port} and we connected to postgress`)
})
        } catch (error) {
            console.log(error)
        }
    }

}
checkdb()