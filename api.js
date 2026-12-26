// API de notas escolares — Node.js puro (sem dependencias)
const http = require('http');

let alunos = [
  { id: 1, nome: 'Ana Beatriz', nota: 9.0 },
  { id: 2, nome: 'Carlos Eduardo', nota: 6.5 },
];
let proximoId = 3;

function responder(res, codigo, dados) {
  res.writeHead(codigo, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(dados));
}

const servidor = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/alunos') {
    return responder(res, 200, alunos);
  }
  if (req.method === 'GET' && url.pathname === '/media') {
    const media = alunos.length
      ? alunos.reduce((s, a) => s + a.nota, 0) / alunos.length : 0;
    return responder(res, 200, { total: alunos.length, media: +media.toFixed(2) });
  }
  if (req.method === 'POST' && url.pathname === '/alunos') {
    let corpo = '';
    req.on('data', (c) => (corpo += c));
    req.on('end', () => {
      try {
        const { nome, nota } = JSON.parse(corpo);
        if (!nome || typeof nota !== 'number' || nota < 0 || nota > 10) {
          return responder(res, 422, { erro: 'nome e nota (0-10) sao obrigatorios' });
        }
        const aluno = { id: proximoId++, nome, nota };
        alunos.push(aluno);
        responder(res, 201, aluno);
      } catch {
        responder(res, 400, { erro: 'JSON invalido' });
      }
    });
    return;
  }
  responder(res, 404, { erro: 'rota nao encontrada' });
});

servidor.listen(3000, () => console.log('API em http://localhost:3000'));
