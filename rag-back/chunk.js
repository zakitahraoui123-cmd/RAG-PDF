

function chunkcut(text){

const chunkLength=1000
const smallchunk=[]
for (let i=0 ; i<text.length ; i+=chunkLength){
    
const chunk_text=text.slice(i,i+chunkLength)

smallchunk.push(chunk_text)
}
return smallchunk

}
export default chunkcut;