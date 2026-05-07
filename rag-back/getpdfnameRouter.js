import express from "express"
import { pc } from "./pinecone.js"

const pdfnamesRouter=express.Router()
pdfnamesRouter.get('/getpdfnames',async(_,res)=>{
    console.log('we hit')
const index=pc.index('developer-quickstart-js')
const indexes = await index.describeIndexStats();
const nameofPdf=indexes.namespaces
const mapping=Object.keys(nameofPdf)
if(mapping.length>=1){
    return res.status(200).json({mapping})
}else{
    return res.status(201).send('no pdf')
}
})



export default pdfnamesRouter;