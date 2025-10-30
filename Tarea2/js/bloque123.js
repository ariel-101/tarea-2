// contar caracteres de empleados 
console.log("BLOQUE#1:Ejercicios con Objetos Simples");
console.log("ejercicio #1:");
function contarCaracteresEmpleados() {
     empleados = [
       {nombre:"Juan Pérez", edad: 20}
    ];

    for (let i = 0; i < empleados.length; i++) {
      console.log(`El nombre ${empleados[i].nombre} tiene ${empleados[i].nombre.length} caracteres.`);
     }
}
debugger;
contarCaracteresEmpleados();
//Contar apariciones de una vocal en el nombre de un producto
console.log("ejercicio #2:");
function contarVocalEnProducto() {
    let producto = {"nombre": "televisor", "precio": 100};
    let vocal = "e";
    let contador = 0;

    for(let i = 0; i < producto.nombre.length; i++) {
        if(producto.nombre[i] === vocal){
            contador++;
        }
    }
    
    // Mostrar resultado
    console.log(`La vocal '${vocal}' aparece ${contador} veces en '${producto.nombre}'.`);
}
debugger;
contarVocalEnProducto();

// Invertir el nombre de una persona
console.log("ejercicio #3:");
function invertirNombrePersona() {
    let persona = {"nombre": "Ana María", "edad": 25};
    let nombreInvertido = "";
    for(let i = persona.nombre.length - 1; i >= 0; i--) {
        nombreInvertido += persona.nombre[i];
    }
    console.log(`El nombre invertido de '${persona.nombre}' es '${nombreInvertido}'.`);
}
debugger;
invertirNombrePersona();

//comparar longitudes de nombres entre dos empleados
console.log("ejercicio #4:");
function compararLongitudesNombres() {
    let empleado1 = {"nombre": "Carlos", "edad": 30};
    let empleado2 = {"nombre": "Luisa", "edad": 28};
        if(empleado1.nombre.length > empleado2.nombre.length) {
        console.log(`El empleado con el nombre más largo es: ${empleado1.nombre}`);
        }
        else if(empleado1.nombre.length < empleado2.nombre.length) {
        console.log(`El empleado con el nombre más largo es: ${empleado2.nombre}`);
    }
    else {
        console.log("Ambos empleados tienen nombres de la misma longitud");
    }
}
debugger;
compararLongitudesNombres();

//Obtener iniciales del cargo de un empleado
console.log("ejercicio #5:");
function obtenerInicialesCargo() {
    let empleado = {"nombre": "Sofía", "cargo": "Desarrolladora De Software"};
    let iniciales = "";
    let palabras = empleado.cargo.split(" ");
    for(let i = 0; i < palabras.length; i++) {
        iniciales += palabras[i][0];
    }   
    console.log(`Las iniciales del cargo '${empleado.cargo}' son '${iniciales}'.`);
} 
debugger;
obtenerInicialesCargo();

console.log("BLOQUE#2:Objetos en Listas (versión con arreglos de objetos)");
//Contar caracteres en nombres de varios empleados
console.log("ejercicio #6:");
function contarCaracteresNombresEmpleados1(){
    let empleados1 = [
        {nombre: "Ana", edad: 22},
        {nombre: "Luis", edad: 29},
        {nombre: "María", edad: 24},
        {nombre: "Jorge", edad: 31}
    ];
    for (let i = 0; i < empleados1.length; i++) {
        console.log(`${empleados1[i].nombre} "tiene" ${empleados1[i].nombre.length} caracteres`);
    }
}
debugger;
contarCaracteresNombresEmpleados1();

//contar vocales en nombres de empleados
console.log("ejercicio #7:");
function contarVocalesNombresEmpleados(){
    let empleados2 = [
        {nombre: "Ana", edad: 22},
        {nombre: "Luisa", edad: 29},
        {nombre: "María", edad: 24},
        {nombre: "Lucia", edad: 31}
    ];
    let vocales = "a";
   for (let i = 0; i < empleados2.length; i++) {
        let contador = 0;
        for (let j = 0; j < empleados2[i].nombre.length; j++) {
            if (empleados2[i].nombre[j] === vocales) {
                contador++;
            }
        }
        console.log(`${empleados2[i].nombre} "tiene" ${contador} "vez" '${vocales}'`);
    }
}
debugger;
contarVocalesNombresEmpleados();

// Invertir los nombres de empleados
console.log("ejercicio #8:");
function invertirNombresEmpleados(){
    let empleados3 = [
        {nombre: "Carlos", edad: 30},
        {nombre: "Luisa", edad: 28},
        {nombre: "Miguel", edad: 35},
        {nombre: "Sofía", edad: 26}
    ];
    for (let i = 0; i < empleados3.length; i++) {
        let nombreInvertido = "";
        for (let j = empleados3[i].nombre.length - 1; j >= 0; j--) {
            nombreInvertido += empleados3[i].nombre[j];
        }   
        console.log(`El nombre invertido de '${empleados3[i].nombre}' es '${nombreInvertido}'.`);
    }
}
debugger;
invertirNombresEmpleados();

//Comparar longitudes de ciudades de residencia
console.log("ejercicio #9:");
function compararLongitudesCiudades(){
    let empleados4 = [
        {"nombre": "Carlos", "ciudad": "Milagro"},
        {"nombre": "Andrea", "ciudad": "Guayaquil"},
        {"nombre": "José", "ciudad": "Quito"}
    ];

    let ciudadMasLarga = empleados4[0].ciudad; 

    for (let i = 1; i < empleados4.length; i++) {
        if (empleados4[i].ciudad.length > ciudadMasLarga.length) {
            ciudadMasLarga = empleados4[i].ciudad; // para ver si hay una ciudad más larga
        }
    }
    console.log(`La ciudad con más letras es '${ciudadMasLarga}' (${ciudadMasLarga.length} letras).`);
}

debugger;
compararLongitudesCiudades();

//Obtener iniciales de cargos de varios empleados
console.log("ejercicio #10:");
function obtenerInicialesCargos() {
    let empleados = [
        {"cargo": "Director General Académico"},
        {"cargo": "Jefe De Laboratorio"},
        {"cargo": "Asistente Administrativo"}
    ];

    // Recorrer los empleados y obtener las iniciales
    for (let i = 0; i < empleados.length; i++) {
        let iniciales = "";
        let palabras = empleados[i].cargo.split(" ");
        for (let j = 0; j < palabras.length; j++) {
            iniciales += palabras[j][0] + ".";
        }
        console.log(`${empleados[i].cargo} tiene ${iniciales}`);
    }
}

debugger;
obtenerInicialesCargos();

console.log("BLOQUE#3:Ejercicios numéricos aplicados a objetos");
// Promedio de calificaciones mayores a 70 (en empleados)
console.log("ejercicio #11:");
function calcularPromedioNotas() {
    let empleados = [
        {"nombre": "Ana", "nota": 65},
        {"nombre": "Luis", "nota": 80},
        {"nombre": "Carla", "nota": 90},
        {"nombre": "José", "nota": 50},
        {"nombre": "Marta", "nota": 75}
    ];

    let sumaNotas = 0;
    let contador = 0;

    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].nota >= 70) {
            sumaNotas += empleados[i].nota;
            contador++;
        }
    }
    let promedio = sumaNotas / contador;

    console.log(`El promedio de notas es: ${promedio}`);
}
debugger;
calcularPromedioNotas();

//Contar empleados con edad negativa o inválida
console.log("ejercicio #12:");
function contarEdadesInvalidas() {
    let empleados = [
        {"nombre": "Ana", "edad": 22},
        {"nombre": "Luis", "edad": -5},
        {"nombre": "Carla", "edad": 0}
    ];

    let contador = 0;
    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].edad <= 0) {
            contador++;
        }
    }
    console.log(`Cantidad de edades inválidas: ${contador}`);
}

debugger;
contarEdadesInvalidas();

//Promedio de edad: mayores vs menores de edad
console.log("ejercicio #13:");
function calcularPromediosPorEdad() {
    let empleados = [
        {"nombre": "Ana", "edad": 17},
        {"nombre": "Luis", "edad": 20},
        {"nombre": "Carla", "edad": 35},
        {"nombre": "José", "edad": 15},
        {"nombre": "Marta", "edad": 18}
    ];

    let sumaMayores = 0;
    let contadorMayores = 0;
    let sumaMenores = 0;
    let contadorMenores = 0;
    // for para saber si es menor o mayor
    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].edad >= 18) {
            sumaMayores += empleados[i].edad;
            contadorMayores++;
        } else {
            sumaMenores += empleados[i].edad;
            contadorMenores++;
        }
    }
    let promedioMayores = sumaMayores / contadorMayores;
    let promedioMenores = sumaMenores / contadorMenores;

    console.log(`Promedio de mayores: ${promedioMayores}`);
    console.log(`Promedio de menores: ${promedioMenores}`);
}

debugger;
calcularPromediosPorEdad();

//Mostrar la tabla de multiplicar del salario
console.log("ejercicio #14:");
function mostrarTablaMultiplicarSalario() {
    let empleado = {"nombre": "Luis", "salario": 300};
    
    console.log(`Tabla del salario (${empleado.salario}):`);
    
    for (let i = 1; i <= 10; i++) {
        let resultado = empleado.salario * i;
        console.log(`${empleado.salario} x ${i} = ${resultado}`);
    }
}

debugger;
mostrarTablaMultiplicarSalario();

//Promedio de salarios pares e impares
console.log("ejercicio #15:");
function calcularPromediosSalarios() {
    let empleados = [
        {"nombre": "Ana", "salario": 450},
        {"nombre": "Luis", "salario": 500},
        {"nombre": "Carla", "salario": 625},
        {"nombre": "José", "salario": 800},
        {"nombre": "Marta", "salario": 705}
    ];

    let sumaSalariosPares = 0;
    let contadorPares = 0;
    let sumaSalariosImpares = 0;
    let contadorImpares = 0;
    // ver salarios en pares e impares
    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].salario % 2 === 0) {
            sumaSalariosPares += empleados[i].salario;
            contadorPares++;
        } else {
            sumaSalariosImpares += empleados[i].salario;
            contadorImpares++;
        }
    }

    let promedioPares = sumaSalariosPares / contadorPares;
    let promedioImpares = sumaSalariosImpares / contadorImpares;

    console.log(`Promedio de salarios pares: ${promedioPares}`);
    console.log(`Promedio de salarios impares: ${promedioImpares}`);
}

debugger;
calcularPromediosSalarios();