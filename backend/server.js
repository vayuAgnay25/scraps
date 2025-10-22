const express = require('express');
const server = express();
const path = require('path');
require('dotenv').config();
const PORT = process.env.PORT;

server.use(express.static(path.join(__dirname,'../frontend')));

function renderPage(req,file){
    res.sendFile(path.join(__dirname, `../frontend/${file}`));
}

server.get('/',(req,res)=>{
    renderPage(res,"index");
})

module.exports = server;

