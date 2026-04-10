let desenhos = [
    "Toy Story", "Bananas de pijamas",
    "Bob esponja", "Scooby Doo"
]

// Contar a quantidade de desenhos

const qtde = desenhos.length
console.log(`Minha lista tem ${qtde} desenhos`)

const desenhoExiste = desenhos.includes('Toy Story')
console.log (`O desenho Toy Story existe na lista? ${desenhoExiste}`)

desenhos.push(`Castelo Rá tim bum`)
console.log(`Lista atualizada ${desenhos}`)

desenhos.unshift (`Monster High`)
console.log(`Lista Atualizada ${desenhos}`)

desenhos.pop ()
console.log(`Lista Atualizada ${desenhos}`)

desenhos.shift()
console.log(`Lista atualizada ${desenhos}`)

//Remover um item do meio da lista 
//Usar o splice (indice do item, a qtde(1) )

desenhos.splice (2, 1)
console.log(`Lista atualizada ${desenhos}`)
