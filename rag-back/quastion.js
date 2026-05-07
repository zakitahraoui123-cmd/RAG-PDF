import express, { json } from "express"
import { indexName } from "./config.js"
import dotenv from "dotenv"
import { pc } from "./pinecone.js"
import { main } from "./ai.js"
import {client} from './redis.js'
dotenv.config()
const pdfRoute=express.Router()



const quastionRouter=express.Router()

quastionRouter.post('/quastion/:pdfchoosen',async(req,res)=>{
    const data=req.body
    const userQuastion=data.user
    const key=`user:${userQuastion}`
    const {pdfchoosen}=req.params
  
    if(client && client.isOpen){
    const cashing= await client.hGet(key,"message")
    if(cashing!==null && Object.keys(cashing).length>0){
        await client.expire(key,3600)
        return res.status(200).json({message:cashing})
    }
}
const index=pc.index('developer-quickstart-js')
const response = await index.namespace(pdfchoosen).searchRecords({
  query: {
    topK: 2,
    inputs: { text:userQuastion

    },
  },
});
const result=response.result.hits;
const resulttxt=result.map(item=>item.fields.chunk_text).join(' ')
const answerfromAi=await main(resulttxt,userQuastion)||`no answer`
try {
     if(client && answerfromAi!== undefined){ 
        const cashanswer=JSON.stringify(answerfromAi)
        
        await client.hSet(key,{
        message:cashanswer
     })}
    return res.status(200).json({message:answerfromAi})
   
} catch (error) {
    return res.json(500).json({message:error})
}
})

export default quastionRouter;