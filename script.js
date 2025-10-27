console.log("Hola desde JavaScript");

// Variables
let nombre = "Luis";  //tipo texto
let edad = 15;	     //tipo numerico
var apellido = "Ojeda" //tipo texto

//constantes
const ciudad = "San Lorenzo";

console.log("Hola ", nombre , apellido, "tu edad es " + edad + " y vives en " + ciudad);

//Tipos de datos
let texto = "Hola"; //Tipo texto (String)
let numero = 10;    //Tipo numerico (Number)
let activo = true;  //Tipo boolenao (Boolean)
let nada = null;    //Tipo nulo    (Null)
let indefinido;     //Tipo indefinido (undefined)

//console.log(typeof(indefinido));

//Arreglos
let frutas = ["manzana","pera","uva"];
console.log(frutas[2]);

//Objetos
let persona = {
	nombre: "Luis",
	Edad: 30,
	Estudiante: true
}
console.log(persona.nombre);

//Operadores
let a = 5, b = 3;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

//Condicionales
edad = 18;
let cedula = true;

if ( edad >= 18) {
	console.log("Eres mayor de edad");
} else{
	console.log("Eres menor de edad");
}

if ( edad >= 18 && cedula == true ) {
	console.log("Bienvenido al divorcio");
} else {
	console.log("No puedes entrar al divorcio");
}

let huevos = true;
let pan = false;

if( huevos == true || pan == true) {
		console.log("Hay desayuno");
} else {
	console.log("No hay desayuno");
}

//Bucles o Ciclos
for (let i = 0; i < 5; i++ ) {
	console.log("contador: " + i);
}

frutas = ["Piña","Guayaba","Mango"]
for(let i = 0; i < 3; i++ ){
	console.log(frutas[i]);
}

for(let i = 0; i < frutas.length; i++ ){
	console.log(frutas[i]);
}

for(let fruta of frutas) {
	console.log(fruta);
}

//Funciones
function saludar( nombre ){
	return "Hola " + nombre;
}

console.log(saludar("Luis"));

function saludar( nombre ){
	console.log ("Hola " + nombre);
}

saludar("Luis");

//Manipular el DOM
let titulo = document.getElementById("titulo");
console.log(titulo.textContent);

let parrafos = document.getElementsByTagName("p");
for (let parrafo of parrafos) {
	console.log(parrafo.innerHTML);
}

//Modificar contenido
titulo.textContent = "Nuevo Titulo";
titulo.style.color = "Red"

//Eventos
let boton = document.getElementById("miBoton");
boton.addEventListener("click", () => {
	alert("¡Boton presionado!");
})


let saludarBtn = document.getElementById("saludarBtn");
let tituloSaludo = document.getElementById("titulo-saludo");
let input = document.getElementById("nombre");

saludarBtn.addEventListener("click", () => {
	let nombre = input.value
	tituloSaludo.textContent = "Hola "+ nombre;
});







