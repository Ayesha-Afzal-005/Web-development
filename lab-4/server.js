const express = require('express');
const app = express();

app.get('/api/products',(req,res) =>{
    res.status(200);
})
app.listen(3000,() =>{
    console.log('Server is at http://localhost:3000');
})