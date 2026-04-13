const personagens = [
  {
    nome: 'Homelander',
    poder: 'Super força',
    grupo: 'Os Sete',
    imagem: "../images/homelander.png",
    descricao: 'O líder dos Sete, poderoso e extremamente perigoso.'
  },
  {
    nome: 'Starlight',
    poder: 'Luz',
    grupo: 'Os Sete',
    imagem: src="../images/starlight.png",
    descricao: 'Heroína com senso de justiça que luta contra a corrupção.'
  },
  {
    nome: 'Billy Butcher',
    poder: 'Humano',
    grupo: 'The Boys',
    imagem: "../images/billy.png",
    descricao: 'Determinado a destruir os supers custe o que custar.'
  },
  {
    nome: 'Hughie',
    poder: 'Humano',
    grupo: 'The Boys',
    imagem: "../images/hughie.png",
    descricao: 'Jovem comum que entra no mundo perigoso dos supers.'
  },
  {
    nome: 'A-Train',
    poder: 'Super velocidade',
    grupo: 'Os Sete',
    imagem: "../images/atrain.png",
    descricao: 'O velocista dos Sete, cheio de conflitos internos.'
  }
];

const temporadas = [
  {
    numero: 1,
    data: '26/07/2019',
    descricao: 'Introdução ao mundo corrupto dos super-heróis e a origem dos The Boys.'
  },
  {
    numero: 2,
    data: '04/09/2020',
    descricao: 'A guerra contra os supers se intensifica e novos personagens surgem.'
  },
  {
    numero: 3,
    data: '03/06/2022',
    descricao: 'O uso do composto V muda tudo e os conflitos ficam mais violentos.'
  },
  {
    numero: 4,
    data: '13/06/2024',
    descricao: 'O mundo entra em colapso com a crescente influência dos supers.'
  },
  {
    numero: 5,
    data: 'Em produção',
    descricao: 'Nova temporada ainda em desenvolvimento.'
  }
];

module.exports = { personagens, temporadas };