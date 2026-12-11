const http = require('http');

function somar(a, b) {
  return a + b;
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>PUCRS DevOps - Fase 2</h1><p>Aplicação Node.js rodando via Docker!</p>');
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

module.exports = { somar };