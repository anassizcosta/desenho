document.addEventListener("DOMContentLoaded", function () {

    const divLista = document.getElementById("lista")
    const nome = document.getElementById("nome")
    const url = document.getElementById("url")
    const link = document.getElementById("link")
    const p = document.getElementById('mensagem')

    let desenhos = []
    let urls = []
    let links = []

    function contar() {
        alert(`Existem ${desenhos.length} desenhos na lista`)
    }

    function verificarExistencia() {
        const nomeBusca = prompt("Digite o nome do desenho")
        const existe = desenhos.includes(nomeBusca)

        alert(existe 
            ? `O desenho ${nomeBusca} existe na lista`
            : `O desenho ${nomeBusca} não existe na lista`)
    }

    function adicionarAoFinal() {
        if (!nome.value || !url.value) return alert("Preencha os campos!")

        desenhos.push(nome.value)
        urls.push(url.value)
        links.push(link.value)

        nome.value = ""
        url.value = ""
        link.value = ""

        atualizar()
    }

    function adicionarComeco() {
        if (!nome.value || !url.value) return alert("Preencha os campos!")

        desenhos.unshift(nome.value)
        urls.unshift(url.value)
        links.unshift(link.value)

        nome.value = ""
        url.value = ""
        link.value = ""

        atualizar()
    }

    function removerOUltimo() {
        if (desenhos.length === 0) return
        desenhos.pop()
        urls.pop()
        links.pop()
        atualizar()
    }

    function removerOPrimeiro() {
        if (desenhos.length === 0) return
        desenhos.shift()
        urls.shift()
        links.shift()
        atualizar()
    }

    function mostraEscondeMensagem() {
        if (desenhos.length > 0) {
            p.style.display = 'none'
            divLista.style.display = 'flex'
        } else {
            p.style.display = 'block'
            divLista.style.display = 'none'
        }
    }

    function mostrarDesenhaNaPagina() {
        divLista.innerHTML = ""

        desenhos.forEach((desenho, i) => {
            const div = document.createElement('div')
            div.id = 'item'

            div.onclick = () => {
                if (links[i]) window.open(links[i], "_blank")
            }

            const h3 = document.createElement('h3')
            h3.textContent = desenho

            const img = document.createElement('img')
            img.src = urls[i]

            div.appendChild(h3)
            div.appendChild(img)
            divLista.appendChild(div)
        })
    }

    function salvarLocalStorage() {
        localStorage.setItem('desenhos', JSON.stringify(desenhos))
        localStorage.setItem('urls', JSON.stringify(urls))
        localStorage.setItem('links', JSON.stringify(links))
    }

    function recarregarLocalStorage() {
        desenhos = JSON.parse(localStorage.getItem('desenhos')) || []
        urls = JSON.parse(localStorage.getItem('urls')) || []
        links = JSON.parse(localStorage.getItem('links')) || []
    }

    function atualizar() {
        mostrarDesenhaNaPagina()
        mostraEscondeMensagem()
        salvarLocalStorage()
    }

    // 🔥 deixa funções acessíveis no HTML
    window.adicionarAoFinal = adicionarAoFinal
    window.adicionarComeco = adicionarComeco
    window.removerOUltimo = removerOUltimo
    window.removerOPrimeiro = removerOPrimeiro
    window.contar = contar
    window.verificarExistencia = verificarExistencia

    // iniciar
    recarregarLocalStorage()
    atualizar()
})