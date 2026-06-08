import {useState} from 'react';

function Calculator() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [operation, setOperation] = useState('');
    const [result, setResult] = useState(0);

     const handleOperation = (operation) => {
         setOperation(operation);
            switch (operation) {
                case '+':
                    setResult(num1 + num2);
                    break;
                case '-':
                    setResult(num1 - num2);
                    break;
                    case '*':
                    setResult(num1 * num2);
                    break;
                    case '/': 
                    setResult(num1 / num2);
                    break;
                default:
                    setResult(0);
            }

     }
    return (
        <div className ='Calculator compenentBox'>
        <input type = 'number' value= {num1} onChange = {(e) => setNum1(Number(e.target.value))}/>
        <input type = 'text' value= {operation} onChange = {(e) => handleOperation(e.target.value)}/>
        <input type = 'number' value= {num2} onChange = {(e) => setNum2(Number(e.target.value))}/>
        <button onClick={() => handleOperation(operation)}>Calculate</button>
        <h2>Result: {result}</h2>
        </div>
    )

}
export default Calculator;