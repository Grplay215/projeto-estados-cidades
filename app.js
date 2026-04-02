/**************************************************************************************************
 * objetivo: arquivo responsavel pela criação da API do projeto de estados e cidades
 * data: 1/04
 * autor: Gabriel Renato
 * versão:1.0
 **************************************************************************************************/

/**********
 * para configurar a API
 * instalar o EXPRESS -> npm install express --save
 *          dependencia para configurar e utilizar o protocolo HTTP para criar a API
 * instalar o CORS    -> npm install cors --save
 *          dependencia para confihurar as permissões de acesso da API
 * 
 * 
 * *****/

//import das dependencias para criar a API
const express   = require ('express')
const cors      = require ('cors')

//criando um objeto do express para criar a API
const app = express()

//configurações do CORS da API
const corsOptions = {
    origin:['*'],    //configuração de origin da requisição (IP ou dominio)
    methods: 'GET',  //configuração dos verbos q serão utilizados na API
    allowedHeaders: ['Content-type', 'Authorization'] //configurações de permissões
                     //tipo de dados   //autorização de acesso
}

//aplica as configurações do cors no app (EXPRESS)
app.use(cors(corsOptions))

//import do arquivo de funções
const estadoscidades = require('./modelo/funcoes.js')

//Endpoint para listar os estados

//retorna uma lista de estados
app.get('/v1/senai/estados', function(request, response) {
    let estados = estadoscidades.getListaDeEstados()
    response.json(estados)
    response.status(200) //requisição de sucedida!!!!
})

//retorna dados de um estado filtrando pela sigla do estado
app.get('/v1/senai/dados/estado/:uf', function(request, response) {
    let sigla = request.params.uf
    let estado = estadoscidades.getDadosEstado(sigla)
    if(estado){
        response.json(estado)
    response.status(200)
    } else {
        response.status(404)
        response.json({"message": "Nunhum estado foi encontrado."})
    }
    
})

//retorna as cidaes filtrando pela sigla do estado
app.get('/v1/senai/cidades/estado/:uf', function(request, response){
    let sigla = request.params.uf
    let cidade = estadoscidades.getCidades(sigla)
    response.json(cidade)
    response.status(200)
})

//retorna os estados filtrando pela região
app.get('/v1/senai/estados/regiao/:rosadosventos', function (request, response) {
    let direcao = request.params.rosadosventos
    let regiao = estadoscidades.getEstadosRegiao(direcao)
    response.json(regiao)
    response.status(200)
})

//retorna dados da ciptal filtrando pela sigla do estado
app.get('/v1/senai/capital/estado/:uf', function(request, response) {
    let sigla = request.params.uf
    let estado = estadoscidades.getCapitalEstado(sigla)
    response.json(estado)
    response.status(200)
})

//retorna os estados q foram capital do brasil
app.get('/v1/senai/estados/capital/pais/brasil', function (request, response) {
    let capital = estadoscidades.getCapitalPais()
    response.json(capital)
    response.status(200)
})

app.get('/v1/senai/help', function (request, response) {
    let docAPI = {
        "api-description": "API para manipular dados de Estados e Cidades",
        "date": "2026-04-02",
        "development": "Gabriel Renato",
        "version": 1.0,
        "endpoints": [
            {   "rota1": "/v1/senai/estados",
                "description": "Retorna a lista de todos os estados"
            },
            {   "rota2": "/v1/senai/dados/estado/sp",
                "description": "Retorna a lista de dados de todos os estados filtrando pela sigla"
            },
            {   "rota3": "/v1/senai/capital/estado/sp",
                "description": "Retorna dados de uma capital filtrando pela sigla"
            },
            {   "rota4": "/v1/senai/estados/regiao/",
                "description": "Retorna estados filtrando pela região"
            },
            {   "rota5": "/v1/senai/estados/capital/pais/brasil",
                "description": "Retorna os estados q ja foram capitais  do brasilo"
            },
            {   "rota5": "/v1/senai/cidades/estado/:uf",
                "description": "Retorna as cidades filtrando pela sigla do estado"
            },
        ]
    }
    response.json(docAPI)
    response.status(200)
})

//fazer o START na API (aguardando as requisições)
app.listen(4040, function(){
    console.log('API aguardadndo novas requisições ...')
})