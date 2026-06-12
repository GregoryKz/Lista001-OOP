class Playlist {
  constructor(){
    this.musicas = [];
  }

  ordenarPorDuracao(){
    this.musicas.sort(
      (a,b)=>a.duracao-b.duracao
    );
  }
}