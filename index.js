const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (rq, res) =>{
    res.send('user server is available');

    
})

app.listen(port, () =>{
    console.log(`users server started on port: ${port}`);
})

