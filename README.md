# API Firebase do Imune Kids

**TypeScript · Express · Firebase**

A API reúne autenticação, operações no Firestore e Realtime Database, envio de mensagens e upload. Os controladores são separados por serviço e operação.

## Por onde começar

- [src/routes.ts](./src/routes.ts)
- [src/controller/ReadFirestoreController.ts](./src/controller/ReadFirestoreController.ts)
- [src/repositories/firebaseLoginRepository.ts](./src/repositories/firebaseLoginRepository.ts)
- [apiary.apib](./apiary.apib)

## Execução local

```bash
npm install
npm run dev
```

## Como conferir

Use credenciais próprias em ambiente de teste e registros fictícios. Confira as rotas implementadas antes de seguir os exemplos históricos. Comece por uma leitura e valide os limites de acesso antes de testar escrita ou envio.

---

## Documentação original

<img style="border-radius: 50%;" src="https://github.com/ImuneKids/firebase-api/blob/main/imune%20desenvolvedores%20transparencia-01%201.png" width="300px;" alt=""/>

# API Firebase - Imune Kids

Tabela de conteúdos
=================
   * [Tabela de Conteúdos](#tabela-de-conteúdos)
   * [Descrição do projeto](#descrição-do-projeto)
   * [Status do projeto](#status-do-projeto)
   * [Features](#features)
   * [Como usar](#como-usar)
      * [Pré-Requisitos](#pré-requisitos)
      * [Rodando o backend](#rodando-o-backend)
      * [Testando](#testando)
   * [Tecnologias](#tecnologias)
   * [Autor](#autor)
   * [Changelog](#changelog)
   * [Contribuição](#contribuição)
   * [Licença](#licença)

## Descrição do projeto

<p> API REST construída pela equipe de desenvolvimento da Imune Kids para a que seja feita integração com a iPaaS APIPASS. </p>


## Status do projeto

<h4> 🚧  API Firebase 🚀 Em construção...  🚧 </h4>


## Features

- [x] Cadastrar usuário;
- [x] Login usuário;
- [x] Criar collection;
- [x] Ler collection;
- [x] Atualizar collection;
- [x] Excluir collection.


## Como usar

### Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina as seguintes ferramentas:
[Git](https://git-scm.com), [Node.js](https://nodejs.org/en/). 

Além disto é bom ter um editor para trabalhar com o código como [VSCode](https://code.visualstudio.com/)


### Rodando o Backend

```bash
# Clone este repositório
$ git clone <https://github.com/ImuneKids/firebase-api.git>

# Acesse a pasta do projeto no terminal/cmd
$ cd firebase-api

# Instale as dependências
$ npm i

# Execute a aplicação em modo de desenvolvimento
$ npm start

# O servidor inciará na porta:5000 - acesse <https://localhost:5000>
```


### Testando

```bash
$ npm test
```

Se você encontrar um problema com seus testes, verifique os parâmetros do cabeçalho disponíveis em `src/index.test.js`


## Tecnologias

As seguintes ferramentas foram usadas na construção do projeto:

- [Node.js](https://nodejs.org/en/)
- [TypeScript](https://www.typescriptlang.org/)
- [Firebase](https://firebase.google.com/)
- [Express](https://expressjs.com/)


## Autor

<a href="https://github.com/ImuneKids">
 <img style="border-radius: 50%;" src="https://avatars.githubusercontent.com/u/72822657?v=4" width="100px;" alt=""/>
 <br />
 <sub><b>Imune Kids</b></sub></a> <a href="https://github.com/ImuneKids" title="Imune Kids">🚀</a>


### Feito por Imune Kids 👋🏽 Entre em contato!

[![Twitter Badge](https://img.shields.io/badge/-@imune_kids-1ca0f1?style=flat-square&labelColor=1ca0f1&logo=twitter&logoColor=white&link=https://twitter.com/imune_kids)](https://twitter.com/imune_kids) 
[![Linkedin Badge](https://img.shields.io/badge/-imunekids-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/company/imunekids/mycompany/)](https://www.linkedin.com/company/imunekids/mycompany/) 
[![Gmail Badge](https://img.shields.io/badge/-tech@imunekids.com.br-c14438?style=flat-square&logo=Gmail&logoColor=white&link=mailto:tech@imunekids.com.br)](mailto:tech@imunekids.com.br)

<a href="https://api-firebase-imunekids.herokuapp.com"> Deploy da aplicação aqui </a>


## Changelog

- 1.0 - 05/05/2021 - Primeira versão

## Contribuição

<table>
  <tr>
    <td align="center"><a href="https://github.com/wictor-parmenis"><img style="border-radius: 50%;" src="https://avatars.githubusercontent.com/u/69405601?v=4" width="100px;" alt=""/><br /><sub><b>Wictor Gomes</b></sub></a><br /><a href="https://www.imunekids.com.br/" title="imunekids">👨‍🚀</a></td>
    <td align="center"><a href="https://github.com/ImuneKids"><img style="border-radius: 50%;" src="https://avatars.githubusercontent.com/u/72822657?v=4" width="100px;" alt=""/><br /><sub><b>Imune Kids</b></sub></a><br /><a href="https://www.imunekids.com.br/" title="imunekids">👨‍🚀</a></td>
    <td align="center"><a href="https://imunekids.com.br"><img style="border-radius: 50%;" src="https://avatars.githubusercontent.com/u/51492348?v=4" width="100px;" alt=""/><br /><sub><b>Alberto Lemos</b></sub></a><br /><a href="https://imunekids.com.br/" title="imunekids">👨‍🚀</a></td>
    <td align="center"><a href="https://imunekids.com.br"><img style="border-radius: 50%;" src="https://avatars.githubusercontent.com/u/38479849?v=4" width="100px;" alt=""/><br /><sub><b>Adilson</b></sub></a><br /><a href="https://imunekids.com.br/" title="imunekids">👨‍🚀</a></td>
  </tr>
</table>


## Licença

[MIT](LICENSE)
