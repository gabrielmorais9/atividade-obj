const cell = {
  marca: "motorola",
  modelo: "G",
  bateria : "80",
  espaco : "32"
}

for(let propriedade in cell){
  if (propriedade==="marca"){
    cell[propriedade]="Xiaomi"
  }

if (propriedade==="modelo"){
    cell[propriedade]="poco"
  }

  if (propriedade==="bateria"){
    cell[propriedade]=100
  }

if (propriedade==="espaco"){
    cell[propriedade]=250
  }
}

for(let propriedade in cell){
  console.log(propriedade + ": " + cell[propriedade])
}