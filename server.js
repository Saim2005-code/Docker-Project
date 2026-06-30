const http = require("http")

const server = http.createServer((req,res)=>{
    res.end("Hello this is docker this side")
})

server.listen(3000,()=>{ console.log("docker is listening from 3000") })