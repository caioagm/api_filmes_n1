const express = require("express"); //importando o express


const app = express(); //criando o servidor usando o express

app.use(express.json());
//criano uma rota principal( / )
//estratura: servidor.verbo("caminho"), (req, res) => {funçãp} )

//req entra no servidor 
//res sai do servidor 

app.get("/", (req, res)=> {
    res.send("API de Filmes")
} )

//criação da porta, definir onde o servidor vai rodar .

const PORT = 3000;

app.listen(PORT, () =>{
    console.log(`servidor rodando na porta http:localhost:${PORT}`)
})

//Criando um mini banco de dados, array de objetoss [{},{},{}]

const filmes = [
    {
        id:1,
        titulo:"Interestelar",
        genero: "Ficção",
    },
    {
        id:2,
        titulo: "velozes e furiosos 5",
        genero: "ação",
    },
    {
        id:3,
        titulo: "as branquelas",
        genero: "Comedia",
    },
    {
        id:4,
        titulo: "O poderoso chefão",
        genero: "drama",
    },
    {
        id:5,
        titulo: "missão impossivel",
        genero: "Ação",
    },
    {
        id:6,
        titulo: "Até que a sorte nos separe",
        genero: "comedia",
    },
    {
        id: 7,
        titulo: "oblivion",
        genero:"ficção",

    }

    
];

//criando uma rota para mostrar os filmes 

app.get("/filmes", (req, res) => {
res.json(filmes);
});

//verbo post é usado para enviar dados do cliente para o servidor 


//o id vem da url, tudo que vem da url vem como texto(string)

app.get("/filmes/:id", (req, res) => {
    const idQUeFoiPEgoNaURL = Number(req.params.id); //essa variavel serve para guardar os IDS e tambem converter a string para um valor numerico 
    
    const filmeEncontrado = filmes.find((filmes) => filmes.id == idQUeFoiPEgoNaURL,);


//retorno em formato JSON
    res.json(filmeEncontrado);
})


//------ Cadastrando um novo filme

app.post("/filmes", (req,res)=> {

    const novoFilme = {

        id: filmes.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero,

    };

    filmes.push(novoFilme);
    res.send(novoFilme);
res.send(`Filmes ${novoFilme.titulo} cadastrado com sucesso`);    

});


//----POstamn é uma ferramente utizada para testar requisições HTTP. Conseguimos simular o que o ftont-end faria.


const series =[
    {
        id: 1,
        titulo: "Stranger Things",
        genero: "Ficção"
    }
];

app.get("/series",(req, res) => {
    res.send(series);

});


app.post("/series", (req, res) =>{
    const novaSerie = {
        id: series.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    }

    series.push(novaSerie);
    res.send(`A série${novaSerie.titulo} cadastrada com sucesso`)
})