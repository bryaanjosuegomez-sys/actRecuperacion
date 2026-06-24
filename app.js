let edades = [14,17,19,22,15,30];

let mayores = edades.filter(function(edad) {
    return edad >= 18;
});

console.log(mayores)
//2
let precio = [100, 250, 500, 1000];

let precioFinal = precio.map(function(precio){
    return precio * 1.13;
});

console.log(precioFinal);

//3
let alumnos = [
    {nombre: "Juan", nota : 5}, {nombre: "Maria", nota:9}, {nombre: "Pedro", nota:7 }
];

let aprobado = alumnos.find(function(alumno){
    return alumno.nota >= 6;
});

console.log(aprobado);
//4
let alumnos2 = [
    {nombre: "Juan", nota : 5}, {nombre: "Maria", nota:9}, {nombre: "Pedro", nota:7 }
];

alumnos2.forEach(function(alumno){
    console.log("Alumno: " + alumno.nombre + "- nota: " + alumno.nota);
});
//5
fetch('https://jsonplaceholder.typicode.com/todos/1')
.then(function(respuesta){
    return respuesta.json();
})
.then(function(datos){
    console.log(datos);
});
//6
fetch('https://jsonplaceholder.typicode.com/todos/1')
.then(function(respuesta) {
  return respuesta.json();
})
.then(function(datos){
    console.log(datos.title);
});
//7
fetch('https://pokeapi.co/api/v2/pokemon/ditto')
.then(function(respuesta) {
    return respuesta.json();
})
.then(function(pokemon){
    console.log("Nombre:" + pokemon.name + ", peso:" + pokemon.weight);
});
//8
let agenda = [
    {nombre: "Juan", telefono:"1234-5678"}, {nombre:"Fernando", telefono:"8765-4321"}, {nombre:"David", telefono:"1010-1010"}
];

console.log(agenda[1].telefono);
//9
let carrito = {
    nombreProducto: "Mouse Inalambrico", cantidad: 3
};

if (carrito.catidad > 0) {
    console.log("compra exitosa");
}else{
    console.log("producto agotado");
}
//10
fetch('https://jsonplaceholder.typicode.com/users.')
.then(function(respuesta){
    return respuesta.json();
})
.then(function(usuarios){
    usuarios.forEach(function(usuario) {
        console.log(usuario.name);
    });
});