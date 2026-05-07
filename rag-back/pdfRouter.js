import express from "express"
import { upload } from "./multer.js"
import fs from 'fs'
import pdf from 'pdf-parse-new'
import chunkcut from "./chunk.js"
import { indexName } from "./config.js"
import { pc } from "./pinecone.js"
import dotenv from "dotenv"
import pool from "./postgress.js"
dotenv.config()
const pdfRoute=express.Router()


pdfRoute.post('/hundlpdf',upload.single('file'),async (req,res)=>{
    
    const data=req.file
     const nameOfFile=data.originalname
    
    if(!data) return res.send('no file detected')
    try {
     const fileinfo=data.path
  
       if(!nameOfFile) return
     const search=await pool.query('SELECT * FROM pdf_info WHERE pdf_name=$1',[nameOfFile])
    
     const searchresult=search.rows[0]
    if(!searchresult){
     const pdfSaver=await pool.query('INSERT INTO pdf_info(pdf_name,pdf_path) VALUES ($1,$2)',[nameOfFile,fileinfo])
    }
        
  
    const dataBuffer = fs.readFileSync(fileinfo);
    const read= await pdf(dataBuffer)
    const txt= read.text
    const result=chunkcut(txt)

    const records=result.map((item,i)=>({
        "_id":`chunk_${i}`,
        "chunk_text":item
    }))

        const index=pc.index(indexName)
        await index.namespace(nameOfFile).upsertRecords({records})
        return res.status(200).send('file was saved')

    } catch (error) {
        console.log(error)
        return res.status(500).json(error)
    }
       
  
    

    
})



export default pdfRoute;