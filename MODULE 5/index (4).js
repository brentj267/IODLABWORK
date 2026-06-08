// const calculatorRoutes = 
// require('./routes/calculatorRoutes');

// const express = require('express')

// const friendRoutes = require('./routes/friendRoutes');


// const app = express()
// const port = 3000
// // const port = 80

// // app.get('/', (req, res) => {
// // res.send('Hello World!')
// // })

// // app.get('/test2', (req, res) => {
// // res.send('Hello World!')
// // })
// app.use('/calculator', calculatorRoutes)

// app.listen(port, () => {
// console.log(`Example app listening at
// http://localhost:${port}`)
// })


const express = require("express"); // import the express package
const fs = require('fs');
const path = require('path');

// const friendRoutes = require('./routes/friendRoutes');

const calculatorRoutes = require('./routes/calculatorRoutes');

const Calculator = require('./libraries/Calculator');

const app = express(); // create a new app
const port = 3001; // change this to run the app on a different port - usually a 4 digit number


// parse requests of content-type - application/json (needed for POST and PUT requests using req.body)

const swaggerDocument = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'swagger.json'), 'utf8')
);

const swaggerUi = require('swagger-ui-express');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.json());


app.use('/', express.static('public'))


// app.use('/friends', friendRoutes);
app.use('/calculator', calculatorRoutes);

// starts the backend app on the given port
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
