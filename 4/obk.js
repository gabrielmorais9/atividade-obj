const notas = { 
  matematica: 8.5, 
  portugues: 7.0, 
  historia: 9.0, 
  biologia: 6.5
}
let media = 0
let i = 0
let mediafinal
for (let propriedade in notas){
  media=media+notas[propriedade]
  i=i+1
}

mediafinal=media/i

if (mediafinal< 7 ){
  console.log("Reprovado")
}
else {
  console.log("Aprovado")
}