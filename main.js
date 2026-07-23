const buttonBuscar = document.getElementById("buscar")
const ul = document.getElementById("lista-resultados")

buttonBuscar.addEventListener("click", carregarUsuarios)

async function carregarUsuarios(){
    ul.innerHTML = ""
    try{
        const resposta = await fetch("https://jsonplaceholder.typicode.com/users")

        if(!resposta.ok){
            throw new Error("API não está respondendo.")
        }

        const usuarios = await resposta.json()

        usuarios.forEach((usuario) => {

            const li = document.createElement("li")

            const nome = document.createElement("p")
            nome.textContent = `Nome: ${usuario.name}`

            const username = document.createElement("p")
            username.textContent = `Username: ${usuario.username}`

            const email = document.createElement("p")
            email.textContent = `Email: ${usuario.email}`

            li.appendChild(nome)
            li.appendChild(username)
            li.appendChild(email)
            ul.appendChild(li)
        })

    }

    catch(erro){
        console.error("Erro: " + erro.message)

        const li = document.createElement("li")
        li.classList.add("erro")
        const respostaErro = document.createElement("p")
        respostaErro.textContent = "Erro ao buscar dados."

        li.appendChild(respostaErro)
        ul.appendChild(li)
    }
}
