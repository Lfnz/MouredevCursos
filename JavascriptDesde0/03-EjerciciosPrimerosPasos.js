// 1. Escribe un comentario en una linea
// este es un comentario de una sola linea

// 2. Escribe un comentario en varias Lineas
/*Este es un bloque de codigo de varias
lineas listas para Comentar 
asi que ahi vamos*/

// 3. Declara variables con valores asociados a todos los datos de tipo primitivos
let varString = "Esto es una cadena de texto tipo string"
let varNumber = 1000
let varBoolean = true
let varUndefined
let varNull = null
let varSymbol = Symbol("Esto es una variable de tipo simbolo")
let varBigInt = 1234567890n

// 4. Imprime por consola el valor de todas las variables
console.log("Imprime los valores de las variables:")
console.log(varString)
console.log(varNumber)
console.log(varBoolean)
console.log(varUndefined)
console.log(varNull)
console.log(varSymbol)
console.log(varBigInt)
console.log("\n")

// 5. Imprime por consola el tipo de todas las variables
console.log("Imprime los tipos de variable:")
console.log(typeof varString)
console.log(typeof varNumber)
console.log(typeof varBoolean)
console.log(typeof varUndefined)
console.log(typeof varNull)
console.log(typeof varSymbol)
console.log(typeof varBigInt)
console.log("\n")

// 6. A continuación, modifica los valores de las variables por otros del mismo tipo
varString = "Esto es la modificacion de la variable de texto"
varNumber = 2000
varBoolean = false
varUndefined
varNull = null
varSymbol = Symbol("Esto es la modificacion de la variable de simbolo")
varBigInt = 10987654321n

console.log("Imprime los tipos de variables modificadas:")
console.log(varString)
console.log(varNumber)
console.log(varBoolean)
console.log(varUndefined)
console.log(varNull)
console.log(varSymbol)
console.log(varBigInt)
console.log("\n")

// 7. A continuación, modifica los valores de las variables por otros de distinto tipo
varString = 3000
varNumber = "4000"
varBoolean = null
varUndefined = "TSHDHJH"
varNull = 10002009n
varSymbol = Symbol(23)
varBigInt = false

console.log("Imprime los tipos de variables modificadas:")
console.log(varString)
console.log(varNumber)
console.log(varBoolean)
console.log(varUndefined)
console.log(varNull)
console.log(varSymbol)
console.log(varBigInt)
console.log("\n")

// 8. Declara constantes con valores asociados a todos los tipos de datos primitivos
const varString2 = "Esto es una cadena de texto tipo string"
const varNumber2 = 1000
const varBoolean2 = true
//const varUndefined2
const varNull2 = null
const varSymbol2 = Symbol("Esto es una variable de tipo simbolo")
const varBigInt2 = 1234567890n

// 9. A continuación, mofigica los valores de las constantes
/*const varString2 = "Esto es la modificacion de la variable de simbolo"
const varNumber2 = 2000
const varBoolean2 = false
const varNull2 = 10
const varSymbol2 = Symbol("ya te volvi a modificar")
const varBigInt2 = 1234567890123456789n*/

// 10. comenta las lineas que produzcan algún tipo de error al ejecutarse