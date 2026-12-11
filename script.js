const listatoLibri = document.querySelector(".listato-libri")
const endpoint = "http://127.0.0.1:5500/libri.json"

// fetch(endpoint)
//     .then(response => response.json)
//     .then(data => console.log(data))

const response = await fetch(endpoint)

const libri = await response.json()

async function nomeFunc() {

}

console.log(libri)