import fs from "fs/promises";
import { unlink } from "fs";
import path from "path";

const folder = "./my-uploads";

async function showFiles() {
  try {
    const files = await fs.readdir(folder);
    if(files.length===0) return
    
       const pdf= files[files.length-1]
       const file_path=path.join(folder,pdf)
       await fs.unlink(file_path)
    
    
  } catch (err) {
    console.error("Error reading folder:", err);
  }
}

setInterval(showFiles,1200000)