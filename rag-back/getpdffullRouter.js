import express from "express";
import pool from "./postgress.js";

const pdf=express.Router()
pdf.get('/getpdffull/:pdfchoosen', async (req,res)=>{

    const { pdfchoosen } = req.params;

    if (!pdfchoosen) {
        return res.status(400).json({ error: "missing pdfchoosen" });
    }

    const search= await pool.query('SELECT pdf_path FROM pdf_info WHERE pdf_name=$1',[pdfchoosen])
    const result=search.rows[0]
    if(result){
        try {
            return res.status(200).json({message:result})
        } catch (error) {
            return res.status(500).json({error})
        }
    }
});

export default pdf;