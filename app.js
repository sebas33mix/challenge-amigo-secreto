// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];


function agregarAmigo(){
        let elemento = document.getElementById("amigo");
        let nombre = elemento.value;        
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
