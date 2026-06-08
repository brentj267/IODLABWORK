// "" + 1 + 0
// "" - 1 + 0
// true + false
// !true
// 6 / "3"
// "2" * "3"
// 4 + 5 + "px"
// "$" + 4 + 5
// "4" - 2
// "4px" - 2
// " -9 " + 5
// " -9 " - 5
// null + 1
// undefined + 1
// undefined == null
// undefined === null
// " \t \n" - 2

// console.log(""+1+0)
// console.log(""-1+0)
// console.log(true + false)
// console.log(!true)
// console.log(6/"3")
// console.log("2" * "3")
// console.log(4 + 5 + "px")
// console.log("$" + 4 + 5)
// console.log("4" - 2)
// console.log("4px"-2)
// console.log("-9" + 5)
// console.log("-9" - 5)
// console.log(null + 1)
// console.log(undefined + 1)
// console.log(undefined == null)
// console.log(undefined === null)

// let three = Number ("3") did not have number "3" is a string 
// let four = Number ("4")
// let thirty = Number ("30")
// //what is the value of the following expressions?
// let addition = three + four
// let multiplication = three * four
// let division = three / four
// let subtraction = three - four
// let lessThan1 = three < four
// let lessThan2 = thirty < four

// console.log(multiplication)
//  console.log(addition)
//  console.log(division)
//  console.log(subtraction)
//  console.log(lessThan1)
//  console.log(lessThan2)
// console.log(three)
// console.log(four)
// console.log(thirty)

// if (0) console.log('#1 zero is true')  0 would be false 
// if ("0") console.log('#2 zero is true') string that is not empty so it would be true 
// if (null) console.log('null is true') null is false for an if statement 
// if (-1) console.log('negative is true') -1 would be true as long as it is not a zero    
// if (1) console.log('positive is true') same with this one it is not 0

// let a = 2, b = 3;
// let result = `${a} + ${b} is `;
// result += (a + b < 10) ? 'less than 10': 'greater than 10'

// console.log(result)  the ? becomes if then statement and the += turns into the assigner its like a shorthand 

//  const getGreetingExpr = function(name) {
// return 'Hello ' + name + '!';
// }
// console.log(getGreetingExpr('brent'))
// console.log(getGreetingExpr('zen and zay and bray'))
// const getGreetingArrow = (name) => {
// return 'Hello ' + name + '!';
// }
// console.log(getGreetingArrow('brent brown'))

// const westley = {
// name: 'Westley',
// numFingers: 5
// }
// const rugen = {
// name: 'Count Rugen',
// numFingers: 6
// }
// const inigo = {
// firstName: 'Inigo',
// lastName : 'Montoya',
// greeting(person) {
// let greeting = `Hello ${person.name}, my name is ${this.firstName} ${this.lastName}. `;
// console.log(greeting + this.getCatchPhrase(person));
// },
// getCatchPhrase : (person) => person.numFingers === 6 ? 'you killed my father. Prepareto die' : 'Nice to meet you.'
// }

// inigo.greeting(westley)
// inigo.greeting(rugen)

// const basketballGame = {
// score: 0,
// fouls: 0,
// freeThrow() {
// this.score++;
// return this; },
// basket() {
// this.score += 2;
// return this},
// threePointer() {
// this.score += 3;
// return this},
// foul() {
//     this.fouls++;
//     return this;
// },
// halfTime(){
// console.log(`Halftime score is ${this.score} points with ${this.fouls} fouls`);
// return this}, 
// fullTime () {
//     console.log(`fulltime score is  ${this.score} points with ${this.fouls} fouls`);
//     return this
// }
// }

// //modify each of the above object methods to enable function chaining as below:
// basketballGame.basket().freeThrow().freeThrow().basket().threePointer().halfTime().basket().foul().fullTime();

// const sydney = {
// name: 'Sydney',
// population: 5_121_000,
// state: 'NSW',
// founded: '26 January 1788',
// timezone: 'Australia/Sydney'
// }
// for (let key in sydney){
//     console.log(key);
//     console.log(sydney[key]);
// }
// const houston = {
//     name:'Houston',
//     population: 2_435_715,
//     state: 'TX',
//     founded: 'August 1836',
//     timezone: 'CST',
// }
// for(let key in houston){
//     console.log(key),
//     console.log(houston[key])
// }
// let teamSports = ['Hockey', 'Cricket', 'Volleyball'];
// let moreSports = teamSports;
// moreSports = [...teamSports];
// moreSports.push('Basketball');
// moreSports.push('Football');
// moreSports.shift('Hockey');
// moreSports.unshift('Hockey');
// console.log(teamSports)
// let dog1 = 'Bingo';
// let dog2 = dog1;
// dog2 = 'Cream';
// console.log(dog2)
// let cat1 = { name: 'Fluffy', breed: 'Siberian' };
// let cat2 = cat1 ;
// cat2 = {...cat1};
// cat2.name = 'Earl';
// console.log(cat2);
// console.log(teamSports);
// console.log(cat1);
// console.log(moreSports);
// console.log(dog1);
function Person(name, age) {
this.name = name;
this.age = age;
this.human = true;
this.canDrive = function () {
    return this.age >= 16;
}
}
let Person1 = new Person('Brent', 27);
let Person2 = new Person('Bandy', 33);
console.log(Person1);
console.log(Person1.canDrive());
console.log(Person2);
console.log(Person2.canDrive());
class PersonClass{
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.human = true;
    }
    canDrive() {

        return this.age >= 16;
    }
}
// let Person3 = new PersonClass('Kylee', 16);
let Person3 =  new PersonClass('Lauren', 14);
console.log(Person3);
console.log(Person3.canDrive())
