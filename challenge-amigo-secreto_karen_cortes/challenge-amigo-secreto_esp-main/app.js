let amigos = [];

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value;

    if (nombre !== "") {
        amigos.push(nombre);
        listarAmigos();
        input.value = ""; 
    } else {
        alert("Por favor ingresa el nombre de un amigo, un dato valido");
    }

}

function listarAmigos() {
    const body = document.getElementById("listaAmigos");
    body.innerHTML = '';

    for (let index = 0; index < amigos.length; index++) {
        const li = document.createElement("li");
        li.textContent = amigos[index];
        body.appendChild(li);
        
    }
}

function limpiar() {
    const body = document.getElementById("listaAmigos");
    body.innerHTML = '';
}

function sortearAmigo() {
    limpiar();
    const body = document.getElementById("resultado");
    body.innerHTML = '';
    const indice = Math.floor(Math.random() * amigos.length);
    const li = document.createElement("li");
    li.textContent = "El amigo secreto es: " + amigos[indice];
    body.appendChild(li);
}