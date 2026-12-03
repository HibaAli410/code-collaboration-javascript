console.log('Hello, World!')
let greeting = 'Welcome to the JavaScript world!'
// let show = greeting.charAt(4)
// let show = greeting.charAt(11)
// console.log(show)
//let show = greeting.charCodeAt(4)
// let show = greeting.charCodeAt(0)
// console.log(show)

let text = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
let code = text.codePointAt(9)
console.log(code)

let language = 'JavaScript'

console.log(language.at(0)) // J
console.log(language.at(4)) // S
console.log(language.at(-1)) // t
console.log(language.at(-2)) // p
let f_name = 'MUnnaza'
console.log(f_name.at(0)) // M
console.log(f_name.at(4)) // a
console.log(f_name.at(-1)) // a
console.log(f_name.at(-2)) // z

let message = 'Welcome to JavaScript'

console.log(message.includes('JavaScript')) // true

let language_name = 'JavaScript, php, etc'

console.log(language_name.slice(0, 4)) // Java
console.log(language_name.slice(4)) // Script

let fruit_text = 'Apple, Banana, Kiwi'
let part = fruit_text.slice(7, 13)
console.log(part) // Banana

let email_one = 'hiba@gmail.com'
let email_two = 'munnazasaroosh@gmail.com'
let email = 'zahrabatul@gmail.com'

let username = email_two.slice(0, email_two.indexOf('@'))

console.log(username) // munnazasaroosh

let userInput = 'JAVASCRIPT'
let correctWord = 'javascript'

if (userInput.toLowerCase() === correctWord) {
  console.log('Matched!')
} else {
  console.log('Not matched!')
}

let firstname = 'Munnaza sarosh'

let languagemessage = 'I like PHP'

console.log(languagemessage.replace('PHP', 'JavaScript'))
