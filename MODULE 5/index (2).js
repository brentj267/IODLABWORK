const calculatorRoutes = 
require('./routes/calculatorRoutes');

const express = require('express')


const app = express()
const port = 3000
// const port = 80

// app.get('/', (req, res) => {
// res.send('Hello World!')
// })

// app.get('/test2', (req, res) => {
// res.send('Hello World!')
// })
app.use('/calculator', calculatorRoutes)

app.listen(port, () => {
console.log(`Example app listening at
http://localhost:${port}`)
})



