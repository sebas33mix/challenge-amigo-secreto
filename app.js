// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];
let elemento = "";
let nombre = "";

function seleccionarElemento(id=String){
    elemento = document.getElementById(id);
    nombre = elemento.value; 

}


function agregarAmigo(){
            seleccionarElemento("amigo")       
            if (nombre != "" ){
                amigos.push(nombre);
                elemento.value = "";
                console.log(amigos);
            }
            else{
                alert("Por favor, inserte un nombre.")
            }
}

function mostrarNombres(){
    let 
}
