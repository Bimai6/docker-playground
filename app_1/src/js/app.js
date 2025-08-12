import express from 'express';

const app = express();
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
    res.send("An output example")
})

app.listen(port, ()=>{
    console.log(`Listening on port http://localhost:${port}`)
})