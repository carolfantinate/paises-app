const input = document.getElementById('inputPais')
const btn = document.getElementById('btnBuscar')
const resultado = document.getElementById('resultado')

input.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        buscarPais()
    }

})

btn.addEventListener('click', buscarPais)

function buscarPais() {
    const nomePais = input.value

    fetch(`https://restcountries.com/v3.1/name/${nomePais}`)
        .then(res => res.json())
        .then(dados => {
            const pais = dados[0]
            const idioma = pais.languages ? Object.values(pais.languages)[0] : "Não informado"
            const moeda = pais.currencies ? Object.values(pais.currencies)[0].name : "Não informado"

            resultado.innerHTML = `
            <div class="card">
                <img src="${pais.flags.svg}">
                <h2>${pais.name.common}</h2>
                <p><strong>Capital:</strong> ${pais.capital}</p>
                <p><strong>População:</strong> ${pais.population}</p>
                <p><strong>Continente:</strong> ${pais.region}</p>
                <p><strong>Idioma:</strong> ${idioma}</p>
                <p><strong>Moeda:</strong> ${moeda}</p>
            </div>
            `
        })

        .catch(() => {
            resultado.innerHTML = `<p>País não encontrado</p>`
        })
}

fetch("https://restcountries.com/v3.1/all")
    .then(res => res.json())
    .then(paises => {

        mostrarPaises(paises)

    })

function mostrarPaises(paises) {
    resultado.innerHTML = ''
    paises.forEach(pais => {
        const card = document.createElement('div')
        card.classList.add('card')
        card.innerHTML = `
            <img src="${pais.flags.svg}">
            <h3>${pais.name.common}</h3>
            <p>${pais.capital ? pais.capital[0] : "Sem capital"}</p>
        `

        resultado.appendChild(card)
    })
}