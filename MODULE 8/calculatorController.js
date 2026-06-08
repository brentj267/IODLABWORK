const calculatorModel = require("../models/calculatorModel");

exports.add = (req, res) => {
  const result = calculatorModel.add(
    Number(req.query.num1),
    Number(req.query.num2)
  );

  res.json({ operation: "add", result });
};

exports.subtract = (req, res) => {
  const result = calculatorModel.subtract(
    Number(req.query.num1),
    Number(req.query.num2)
  );

  res.json({ operation: "subtract", result });
};









// const addNumbers = (req, res) => {
// let number1 = parseInt(req.query.num1);
// let number2 = parseInt(req.query.num2);
// let sum = number1 + number2
// console.log(sum)
// res.status(200)
// res.json({result:sum})
// }

// const subtractNumbers = (req, res) => {
// let number1 = parseInt(req.query.num1);
// let number2 = parseInt(req.query.num2);
// let sum = number1 - number2
// console.log(sum)
// res.status(200)
// res.json({result:sum})
// }

// const Calculator = require('../libraries/Calculator');
// let myCalc = new Calculator()

// const addNumbers = (req, res) => {
// let number1 = parseInt(req.query.num1);
// let number2 = parseInt(req.query.num2);
// let sum = myCalc.add(number1,number2)
// res.status(200)
// res.json({result:sum})
// }


// const subtractNumbers = (req, res) => {
// let number1 = parseInt(req.query.num1);
// let number2 = parseInt(req.query.num2);
// let sum = myCalc.add(number1,number2)
// res.status(200)
// res.json({result:sum})
// }



// module.exports = {
// addNumbers, subtractNumbers
// }
