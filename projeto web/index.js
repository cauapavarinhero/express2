const express = require('express');
const app = express();

// Importando os exercícios
const exVariaveis = require('./exercicios.js/01_variaveis');
const exMatematica = require('./exercicios.js/02_matematica');
const exRelacionais = require('./exercicios.js/03_relacionais');
const exLogicos = require('./exercicios.js/04_logicos');
const exCondicionais = require('./exercicios.js/05_condicionais');
const exLacos = require('./exercicios.js/06_lacos');
const exVetores = require('./exercicios.js/07_vetores');

// Rotas
app.get('/variaveis', (req, res) => {
    res.json(exVariaveis());
});

app.get('/matematica', (req, res) => {
    res.json(exMatematica());
});

app.get('/relacionais', (req, res) => {
    res.json(exRelacionais());
});

app.get('/logicos', (req, res) => {
    res.json(exLogicos());
});

app.get('/condicionais', (req, res) => {
    res.json(exCondicionais());
});

app.get('/lacos', (req, res) => {
    res.json(exLacos());
});

app.get('/vetores', (req, res) => {
    res.json(exVetores());
});

app.get('/', (req, res) => {
    res.send(`
        <h1>Trabalho Node.js</h1>

        <ul>
            <li><a href="/variaveis">Variáveis</a></li>
            <li><a href="/matematica">Matemática</a></li>
            <li><a href="/relacionais">Relacionais</a></li>
            <li><a href="/logicos">Lógicos</a></li>
            <li><a href="/condicionais">Condicionais</a></li>
            <li><a href="/lacos">Laços</a></li>
            <li><a href="/vetores">Vetores</a></li>
        </ul>
    `);
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});