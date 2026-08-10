const playlist = [{
  titulo: "Nuts",
  artista: "Lil Peep",
  duracao: 90
},
musica2 = {
  titulo: "November Rain",
  artista: "Guns and Roses",
  duracao: 300
},
 {
  titulo: "Do I Wanna Know",
  artista: "Arctic Monkeys",
  duracao: 290
}]

playlist.push({
  titulo: "Without Me",
  artista: "Eminem",
  duracao: 350}
)

for(const musica of playlist){
  if(musica.duracao>180){
    console.log(musica)
  }
}