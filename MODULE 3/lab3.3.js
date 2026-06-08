//1
// function makeCounter() {

// let currentCount = 0;

// return function() {
// currentCount++;
// console.log(currentCount)
// return currentCount;
// };
// }
// let counter1 = makeCounter();
// let counter2 = makeCounter();
// counter1(); // 1
// counter1(); // 2
// counter2();
// counter2();

// function makeCounterB(startFrom){
// let currentCount = startFrom;
// return function() { 
//     currentCount++;
//     console.log(currentCount);
//     return currentCount;
// }
// }
// let counter3 = makeCounterB(5);
// counter3();
// counter3();
// function makeCounterC(startFrom,incrementBy){
//     let currentCount = startFrom;
//     return function() {
//         currentCount += incrementBy
//         console.log(currentCount);
//         return currentCount;
//     }   
// }
// let counter4 = makeCounterC(10, 5);
// counter4();
// counter4();


//2
// function delayMsg(msg)
// {
// console.log(`This message will be printed after a delay: ${msg}`)
// }
//B rewrite as arrow
// const delayMsg = (msg) => console.log(`this message will be printed after delay: ${msg}`)
// setTimeout(delayMsg, 100, '#1: Delayed by 100ms');
// setTimeout(delayMsg, 20, '#2: Delayed by 20ms');
// setTimeout(delayMsg, 0, '#3: Delayed by 0ms');
// delayMsg('#4: Not delayed at all')
// //C.
// let fifthTimerRef = setTimeout(delayMsg, 10*1000, '#5:longest delay')

// //A. high to low  is the order it will print

// //D. clearTimeout(fifthTimerRef)

//3.
//A.
// function debounce(func) {
//     let timeout
//     return function(){
//         clearTimeout(timeout)
//         timeout = setTimeout(func, 1000)
//     }
// }
// //B.
// function debounceB(func, ms) {
//     let timeout
//     return function (){
//         clearTimeout(timeout)

//         timeout = setTimeout(func, ms)
//     }
// }

// //C.

// function printMeC(){
// console.log(`printing debounced message c ${msg}`)
// }

// printMeC = debounceC(printMeC, 1200)

// setTimeout(printMeC, 100, 'Message 1')
// setTimeout(printMeC, 200, 'Message 2')
// setTimeout(printMeC, 300, 'Message 3')

// function debounceC(func, ms) {
//     let timeout

//     return function (msg){
//         clearTimeout(timeout)
//         timeout = setTimeout(func, ms, msg)
//     }
    
// }

// function printMe() {
// console.log('printing debounced message')
// }
// printMe = debounce(printMe); //create this debounce function for a)
// //fire off 3 calls to printMe within 300ms - only the LAST one should print, after
// // 1000ms of no calls
// setTimeout( printMe, 100);
// setTimeout( printMe, 200);
// setTimeout( printMe, 300);

//4. 
// //A.
// function printFibonacci() {
//     let first = 1
//     let second = 2

//     console.log(first)
//     console.log(second)
    
//     setInterval(function printNext() {
//         let next = first + second
//         console.log(next)

//         first = second
//         second = next
//     }, 1000)
// }

// //B

// function printFibonacciTimeouts(){
//     let [first, second] = [1,1]
//     console.log(first)
//     console.log(second)

//     setTimeout(function printNext(first, second){
//         let next = first + second
//         console.log(next)

//         setTimeout(printNext, 1000, second, next)
//     }, 1000, first, second)
// }


// //C 

// function printFibonacciLimit(limit){
//     let first = 1
//     let second = 1

//     console.log(first)

//     console.log(second)

//     let counter = 2 
    
//     let intervalRef  = setInterval(function printNext(){
//         let next = first + second
//         console.log(next)

//         first = second 
//         second = next

//         counter ++

//         if (counter == limit) clearInterval(intervalRef)
//     },1000)
// }

// printFibonacciLimit(10)

//5.


// let car = {
// make: "Porsche",
// model: '911',
// year: 1964,
// description() {
// console.log(`This car is a ${this.make} ${this.model} from ${this.year}`);
// }
// };

// car.description(); //works
// setTimeout(car.description, 200); //fails
// //A.1 it will not work because it setTimeout is a nested function and cannot be used to call a function 

// //A.2
// setTimeout(() => car.description(), 200)
// //B
// car = {...car, year: 2026}
// /
// // it works but prints new year instead of original

// //D

// let describeCar = car.description.bind(car)

// setTimeout(describeCar, 400)

// car = {...car, year: 2026}

// //6.
// //A
// function multiply(a, b) {
// console.log( a * b );
// }

// Function.prototype.delay = function(ms) {
//     let origionalFunction = this 
//     return function(arg1, arg2){
//         setTimeout(origionalFunction, ms, arg1, arg2)
//     }
// }   

// multiply.delay(500)(5, 5); // prints 25 after 500 milliseconds

// //B
// Function.prototype.delayB = function(ms){
//     let originalFunction = this 
//     return function() {
//         setTimeout(() =>  originalFunction.apply(this, arguments), ms)
//     }
// }

// //C.
// function mulitply4(a,b,c,d){
//     console.log(a * b * c * d) 
// }
// multiply.delayB(500)(5,5,5,5)

//7.

// class DigitalClock {
// constructor(prefix) {
// this.prefix = prefix;
// }
// display() {
// let date = new Date();
// //create 3 variables in one go using array destructuring
// let [hours, mins, secs] = [date.getHours(), date.getMinutes(), date.getSeconds()];
// if (hours < 10) hours = '0' + hours;
// if (mins < 10) mins = '0' + mins;
// if (secs < 10) secs = '0' + secs;
// console.log(`${this.prefix} ${hours}:${mins}:${secs}`);
// }
// stop() {
// clearInterval(this.timer);
// }
// start() {
// this.display();
// this.timer = setInterval(() => this.display(), 1000);
// }
// }
// //A

// class PrecisionClock extends DigitalClock {
//     constructor(prefix, precision) {
//         super(prefix)
//         this.precision = precision ? precision : 1000
//     }
//     start () {
//         this.display()
//         this.timer = setInterval(() => this.display(), this.precision)
//     }
// }
// const myPreciseClock = new PrecisionClock('my precise clock:', 2000)
// myPreciseClock.start()
// const myClock = new DigitalClock('my clock:')
// myClock.start()
// //B
// class AlarmClock extends DigitalClock {
//     constructor(prefix, wakeupTime) {
//         super(prefix)
//         this.wakeupTime = wakeupTime ? wakeupTime : '07:00'
//     }
//     checkDisplay(){
//         const now = new Date()
//         const wakeupHours = this.wakeupTime.substring(0,2)
//         const wakeupMins = this.wakeupTime.substring(3)
//         if (now.getHours() == wakeupHours && now.getMinutes() == wakeupMins) {
//             console.log('Wake up!')
//             this.stop()
//         } else {
//             this.display()
//         }
//     }
//         start() {
//             this.checkDisplay()
//             this.timer = setInterval(() => this.checkDisplay(), 1000)
//         }

//     }


// const myAlarmClock = new AlarmClock('my alarm clock:', '17:00')
// myAlarmClock.start()
 
//8.

// function orderItems(itemName) {
// return `Order placed for: ${itemName}`;
// }
// // create a decorated version of the original function
// // const validatedOrderItem = validateStringArg(orderItems);
// // console.log(validatedOrderItem("Apple Watch")); // should run the function
// // console.log(validatedOrderItem(123)); // should throw an error


// //B
// function orderItems(...itemNames) {
//     return `Order placed for: ${itemNames.join(', ')}`
// }



// //A
// function validateStringArg(fn) {
//     return function(arg) {
//         if (typeof arg !== 'string') {
//            throw new Error("Argument must be a string");
//            return
//         }
//         return fn(arg);
//     }
// }

// //C 
// function validateStringArgs(fn) {
//     return function() {
//         for (let arg of arguments) {
//             if (typeof arg !== 'string') {
//                 throw new Error(`All arguments must be a string: ${arg}`);
//             }
//         }
//         return fn.apply(this, arguments)
        
//     }
// }

// const validatedOrderItem = validateStringArgs(orderItems)
// const validateOrderItems = validateStringArg(orderItems)

// try{
//     console.log(validatedOrderItem("Apple Watch", "iPad", "iPhone"))
// } catch (err) {
//     console.error(err)
// }

//9.
// //A 
// function randomDelay() {
// let delay = Math.ceil(Math.random() * 20)
// return new Promise((resolve) => {   
//     setTimeout(() => resolve(), delay * 1000)
// })
// }
// //B

// function randomDelayB() {
//     let delay = Math.ceil(Math.random() * 20)
//     return new Promise((resolve, reject) => 
//         setTimeout(() => (delay % 2 === 0 ? resolve() : reject()), delay * 1000)
//     )
// }

// randomDelayB()
// .then(() => console.log('Successful delay'))
// .catch(() => console.log('Failed delay'))

// function randomDelayD() {
//     let randomDelay = Math.ceil(Math.random() * 20)
//     return new Promise((resolve, reject) => {
//         setTimeout(() => (randomDelay % 2 === 0 ? resolve() : reject()), randomDelay * 1000)
//     })
// }

// randomDelayD()
// .then(() => console.log('Successful delay'))
// .catch(() => console.log('Failed delay'))


// randomDelay().then(() => console.log('There appears to have been a delay.'));

//10.
//A
// run 'npm init' and accept all the defaults
// run 'npm install node-fetch'
// run 'npm pkg set type=module'

// import fetch from 'node-fetch'
// globalThis.fetch = fetch
// function fetchURLData(url) {
// let fetchPromise = fetch(url).then(response => {
// if (response.status === 200) {
// return response.json();
// } else {
// throw new Error(`Request failed with status ${response.status}`);
// }
// });
// return fetchPromise;
// }

// fetchURLData('https://jsonplaceholder.typicode.com/todos/1')
// .then(data => console.log(data))
// .catch(error => console.error(error.message));

// async function asyncFetchURLData(url) {
//     let fetchresponse = await fetch(url)
//     if (fetchresponse.status === 200) {
//         let responsedata = await fetchresponse.json()
//         return responsedata
//     } else {
//         throw new Error(`Request failed with status ${fetchresponse.status}`)
//     }
// }

// async function asyncFetchMultipleURLData(urls) {
//     return Promise.all(urls.map(async (urls) => {
//         return response.json()
//     }))
// }

// try{
//     let responseData1 = await 
// asyncFetchURLData('https://jsonplaceholder.typicode.com/todos/1')
//  console.log(responseData1)

//  let responseData2 = await asyncFetchMultipleURLData([
//     'https://jsonplaceholder.typicode.com/todos/1', 
//     'https://jsonplaceholder.typicode.com/todos/2'
// ])

// console.log(responseData2)
// } catch (error) {
//     console.log(error.message)
// }