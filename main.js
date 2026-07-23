const buttonBuscar = document.getElementById("buscar")
const btnAnterior = document.getElementById("anterior")
const btnProxima = document.getElementById("proxima")
const ul = document.getElementById("lista-resultados")
const controles = document.getElementById("controles")
const marcadorPaginas = document.getElementById("marcadorPaginas")

let paginaAtual = 1
const totalUsuarios = 10 //
const itensPorPagina = 3
const maxPaginas = Math.ceil(totalUsuarios / itensPorPagina)

buttonBuscar.addEventListener("click", carregarUsuarios)
btnAnterior.addEventListener("click", retrocederPagina)
btnProxima.addEventListener("click", avancarPagina)

async function carregarUsuarios(){

    marcadorPaginas.textContent = `Página ${paginaAtual} de ${maxPaginas}`
    buttonBuscar.disabled = true;

    try{
        const resposta = await fetch(`https://jsonplaceholder.typicode.com/users?_page=${paginaAtual}&_limit=${itensPorPagina}`)

        if(!resposta.ok){
            throw new Error("API não está respondendo.")
        }

        const usuarios = await resposta.json()
        ul.innerHTML = ""

        usuarios.forEach((usuario) => {

            const li = document.createElement("li")

            const nome = document.createElement("p")
            nome.textContent = usuario.name

            const username = document.createElement("p")
            username.textContent = `Username: ${usuario.username}`

            const email = document.createElement("p")
            email.textContent = `Email: ${usuario.email}`

            li.appendChild(nome)
            li.appendChild(username)
            li.appendChild(email)
            ul.appendChild(li)
        })

        btnAnterior.disabled = paginaAtual === 1
        btnProxima.disabled = paginaAtual === maxPaginas
        controles.hidden = false

    }

    catch(erro){
        console.error("Não foi possível conectar à API.")
        console.error(erro)

        ul.innerHTML = "";
        const li = document.createElement("li")
        li.classList.add("erro")
        const mensagemErro = document.createElement("p")
        mensagemErro.textContent = "Não foi possível carregar os usuários.\nTente novamente mais tarde."

        li.appendChild(mensagemErro)
        ul.appendChild(li)
    }

    finally{
        buttonBuscar.disabled = false
    }
}

function retrocederPagina(){
    if(paginaAtual > 1){
        paginaAtual--
        carregarUsuarios()
    }
    

}

function avancarPagina(){
    if(paginaAtual < maxPaginas){
        paginaAtual++
        carregarUsuarios()
    }
}


