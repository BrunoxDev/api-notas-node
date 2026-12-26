# API de Notas Escolares — Node.js

![Capa do projeto](capa.svg)


> Projeto que desenvolvi para o meu portfólio — sou o **Bruno Henrique da Silva Magalhães** ([@BrunoxDev](https://github.com/BrunoxDev)).
> Skill: **Node.js (JavaScript)** · Nível: **Básico/Intermediário**

## O que é
API REST em Node.js puro (módulo `http`, zero dependências) para lançar notas, listar alunos e calcular a média da turma.

## Como rodar
```bash
node api.js
curl http://localhost:3000/alunos
curl -X POST http://localhost:3000/alunos -H 'Content-Type: application/json' -d '{"nome":"Maria","nota":8.5}'
curl http://localhost:3000/media
```


## Autor
Eu, Bruno Henrique da Silva Magalhães — professor de Robótica Educacional e desenvolvedor, de Guarulhos/SP.

## Habilidades desenvolvidas

Neste projeto, desenvolvi e pratiquei:

- Servidor HTTP em Node.js puro, sem dependências
- Roteamento manual e respostas em JSON
- Validação de entrada e códigos de status
