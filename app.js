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
                console.log(amigos.length);
                crearLista();
            }
            else{
                alert("Por favor, inserte un nombre.")
            }
}

function crearLista(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    //Limpiar lista de amigos mostrados en pantalla
    for (let i = 0; i < amigos.length; i++){
    let li = document.createElement("li");
    li.innerHTML = amigos[i];
    console.log(amigos[i]);
    lista.appendChild(li);

    }

}

function sortearAmigo(){
    if (amigos == ""){
        alert("No hay amigos para sortear :c")
    }
    else{
        let indice = Math.random() * amigos.length;
        let resultado = document.getElementById("resultado");
        resultado.innerHTML = "";
        let resultadoNombre = document.createElement("li");
        resultadoNombre.innerHTML = ` La persona ganadora es ${amigos[Math.floor(indice)]}.`;
        resultado.appendChild(resultadoNombre);
        console.log(resultadoNombre);


    }

}