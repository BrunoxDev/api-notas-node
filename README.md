# API de Notas Escolares — Node.js

![Capa do projeto](capa.svg)


> Projeto de portfólio de **Bruno Henrique da Silva Magalhães** ([@BrunoxDev](https://github.com/BrunoxDev)), criado em **25/12/2026**.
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

## O que este projeto demonstra
- Servidor HTTP e roteamento manual
- JSON e códigos de status
- Validação de entrada

## Autor
Bruno Henrique da Silva Magalhães — professor de Robótica Educacional e desenvolvedor Front-end, Back-end e Mobile, Guarulhos/SP.
