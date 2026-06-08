// function ucFirstLetters(str){
//     let newString = ''
//     let words = str.split (' ')
//      for (let word of words){
//         if (newString.length !=0) newString += ' '
//         newString += word.charAt(0).toUpperCase() + word.substring(1)

//      }
//      return newString
// }

// console.log(ucFirstLetters("los angeles") ) //Los Angeles
// console.log (ucFirstLetters("houston texas")) //Houston Texas

// function truncate(str, max) {
//     if (str.length > max) {
//       return str.substring(0, max) + '...'
//     }
//    else {
//       return str 
//    }
// }
// function truncate(str, max) {
//    return (str.length > max) ? str.substring(0, max) + '...' : str
// }
// console.log(truncate("this text will be truncated if it is too long" , 30))

// const animals = ['Tiger', 'Giraffe']
// console.log(animals)
// animals.push('Snake')
// animals.push('Monkey')
// console.log(animals)
// animals.unshift('Bear')
// animals.unshift('Horse')
// console.log(animals)
// animals.sort()
// console.log(animals)
// function replaceMiddleAnimal(newValue) {
//    let halfWay = animals.length / 2
//    animals[halfWay] = newValue
// }
// console.log(animals)
// replaceMiddleAnimal('Elephant')
// console.log(animals)

// function findMatchingAnimals(beginsWith) {
//    return animals.filter(animal => animal.toLowerCase().startsWith(beginsWith.toLowerCase()))
// }
// console.log(findMatchingAnimals('S'))

// function camelCase(cssProp) {
//    let words = cssProp.split('-') 
//    let camelString = ''
//    words.forEach(word => {
//       if (camelString.length == 0) {
//          camelString = word
//       }
//       else {
//          camelString += word.charAt(0).toUpperCase() + word.substring(1)
//       }
//    })
// return camelString
// }
// console.log(camelCase('margin-left'))

// const camelCase2 = (cssProp) => {
//    let camelString = ''
//    for (let word of cssProp.split('-')) {
//       camelString += (camelString.length == 0) ? word.charAt(0).toUpperCase() + word.substring(1) : word.charAt(0).toUpperCase() + word.substring(1)
//    }
//    return camelString
// }

// console.log(camelCase2('background-image')) 
// console.log(camelCase('display'))

// question 5

// a - FixedTwenty + FixedTen doesnt work because toFixed returns a string and it concatenates the the two values instead of peroforming addition.
//b 

// function currency(float1, float2) {
//    let wholeNumber1 = float1 * 100
//    let wholeNumber2 = float2 * 100
//    return (wholeNumber1 + wholeNumber2) / 100
// }

// function currencyOperation(float1, float2, operation) {
//    let wholeNumber1= float1 * 100
//    let wholeNumber2 = float2 * 100
//    let wholeResult = 0 
//    let factor = 10 *Numdecimals
//    switch(operation) {
//       case '+': 
//       wholeResult = wholeNumber1 + wholeNumber2; break; 
//       case '*' :
//       wholeResult = Math.round(wholeNumber1 * wholeNumber2 / 100); break;
//       case '-' :
//          wholeResult = wholeNumber1 - wholeNumber2; break;
//          case '/' :
//          wholeResult = Math.round(wholeNumber1 / wholeNumber2 * 100) / 100; break;
//             default : 
//       wholeResult = wholeNumber1 + wholeNumber2
//       return wholeResult / 100

//    }
//    return Math.round(wholeResult) / factor
// }
 
// const colors = ['red', 'green', 'blue', 'yellow', 'orange', 'red', 'blue', 'yellow']
// const testScores = [55, 84, 97, 63, 55, 32, 84, 91, 55, 43]

// function unique(duplicatesArray) {
//    const unique = []
//    duplicatesArray.forEach(element => {
//       if (!unique.includes(element)) {
//          unique.push(element)
//       }
//    })
//    return unique
// }



// console.log(unique(colors)) // [ 'red', 'green', 'blue', 'yellow', 'orange' ]
// console.log(unique(testScores)) // [ 55, 84, 97, 63, 32, 91, 43 ]

// const books = [
// { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },
// { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
// { id: 3, title: '1984', author: 'George Orwell', year: 1949 },
// { id: 4, title: 'Brave New World', author: 'Aldous Huxley', year: 1932 },
// { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', year: 1951 },
// ];

// function getBooktitle(bookId){
//    let matchingBook = books.find(book => book.id === bookId)
//    return matchingBook.title
// }
// console.log(getBooktitle(3))

// function getOldBooks() {
//    return books.filter(book => book.year < 1950)
// }
// console.log(getOldBooks())

// function addGenre() {
//    books.map(book => book.genre = 'Classic')
// }
// addGenre();
// console.log(books)

// function getTitles(authorInitial) {
//    return books
//    .filter(book => book.author.toLowerCase().startsWith(authorInitial.toLowerCase())).map(book => book.title)
// }
// console.log(getTitles('F'))

// function latestBook() {
//  let latestYear = 1900
//  books.forEach(book => {
// if (book.year > latestYear) {
//    latestYear = book.year
// } 
// })
// return books.find(book => book.year === latestYear)   
// }
// console.log(latestBook())

// const phoneBookABC = new Map() //an empty map to begin with

// phoneBookABC.set('Annabelle', '0412312343')
// phoneBookABC.set('Barry', '0433221117')
// phoneBookABC.set('Caroline', '0455221182')

// const phoneBookDef = new Map([
//    [ 'David', 1012312343],
//    [ 'Emily', 1033221117],
//    [ 'Frank', 1055221182]
// ])
// phoneBookABC.set('Barry', '0433221117')

// function printPhoneBook(contacts) {
//    for (let entry of contacts) {
//       console.log(entry)
//    }
// }
// printPhoneBook(phoneBookABC)

// const phoneBook = new Map(
//    [...phoneBookABC.entries(), ...phoneBookDef.entries()]
// )

// console.log([...phoneBook.keys()])

// let salaries = {
// "Timothy" : 35000,
// "David" : 25000,
// "Mary" : 55000,
// "Christina" : 75000,
// "James" : 43000
// };

// function sumSalaries(salaries) {
//    let totalSalaries = 0 
//    for (let salary of Object.values(salaries)) {
//       totalSalaries += salary 
//    }
//    return totalSalaries
// }

// console.log(sumSalaries(salaries))

// function topEarner(salaries) {
//    let topSalary = 0
//    let topEarner = ''

//    for (let name in salaries) {
//       if (salaries[name] > topSalary) {
//          topSalary = salaries[name]
//          topEarner = name
//       } 
//    }

//    return topEarner
// }
// console.log(topEarner(salaries) + 'earns the most')

const today = new Date(); console.log('current time is' + today.toLocaleTimeString())
console.log(today.getHours() + ' hours have passed so far today')
console.log(today.getHours()*60 + today.getMinutes() + ' minutes have passed so far today')
console.log(today.getHours()*60*60 + today.getMinutes()+ today.getSeconds() + ' seconds have passed so far today')

const birthday = new Date('1990-01-01')
let years = today.getFullYear() - birthday.getFullYear()
let months = today.getMonth() - birthday.getMonth()
let days = today.getDate() - birthday.getDate()

if (months < 0 || (months === 0 && days < 0)) {
   years--
}

console.log('I am ' + years + ' years old')  

function daysInBetween(date1, date2) {
   const oneDay = 1000 * 60 * 60 * 24
   const date1InMs = date1.getTime()
   const date2InMs = date2.getTime()
   
   return Math.round(Math.abs(date1InMs - date2InMs) / oneDay)
}

const date1 = new Date('2020-01-01')
const date2 = new Date('2020-01-31')

console.log(daysInBetween(date1, date2) + ' days are between ' + date1.toLocaleDateString() + ' and ' + date2.toLocaleDateString())

console.log('Current time is ' + today.toLocaleTimeString())
console.log(today.getHours() + ' hours have passed so far today')

