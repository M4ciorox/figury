const http = require('http');
const fs = require('fs');
const url = require('url');
const host = '127.0.0.1';
const port = 3000;
const server = http.createServer((req, res) => {
  const urlInfo = url.parse(req.url, true);
  const path = urlInfo.pathname;
  const query = urlInfo.query;
  if (path.endsWith('.png') || path.endsWith('.jpg')) {
    try {
      const imgPath = '.' + path;
      const data = fs.readFileSync(imgPath);
      const type = path.endsWith('.jpg') ? 'image/jpeg' : 'image/png';
      res.writeHead(200, { 'Content-Type': type });
      res.end(data);
    } catch (err) {
      res.writeHead(404);
      res.end('Nie znaleziono obrazka');
    }
    return; 
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.write(`
<html lang="pl">
<head>
<meta charset="UTF-8">
<title>Figury</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-success">
<nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
<div class="container-fluid">
<a class="navbar-brand" href="/">Figury</a>
<ul class="navbar-nav me-auto mb-2 mb-lg-0">
<li><a class="nav-link" href="/prostokat">Prostokąt</a></li>
<li><a class="nav-link" href="/kwadrat">Kwadrat</a></li>
<li><a class="nav-link" href="/trojkat">Trójkąt</a></li>
</ul></div></nav><div class="container text-center">
  `);
  if (path === '/') {
    res.write(`
    <center>
    <div class="row justify-content-center">
    <div class="col-md-3">
    <a href="/prostokat"><img src="/images/prostokat.png" class="img-fluid"></a>
    <p><strong>Prostokąt</strong></p>
    </div>
    <div class="col-md-3">
    <a href="/kwadrat"><img src="/images/kwadrat.png" class="img-fluid"></a>
    <p><strong>Kwadrat</strong></p>
    </div>
    <div class="col-md-3">
    <a href="/trojkat"><img src="/images/trojkat.png" class="img-fluid"></a>
    <p><strong>Trójkąt</strong></p>
    </div>
    </div>
    `);
  }
  else if (path === '/prostokat') {
    if (query.a && query.b) {
      const a = parseFloat(query.a);
      const b = parseFloat(query.b);
      const pole = a * b;
      const obwod = 2 * (a + b);
      res.write(`
    <div class="card text-center">
    <div class="card-header bg-primary text-white"><h4>Prostokąt</h4></div>
    <div class="card-body">
    <p>a: ${a}</p>
    <p>b: ${b}</p>
    <p>Pole: ${pole}</p>
    <p>Obwód: ${obwod}</p>
    <a href="/prostokat" class="btn btn-secondary mt-2">Wróć</a>
    </div>
    </div>
      `);
    } else {
      res.write(`
    <div class="card">
    <h4 class="card-title mb-3">Prostokąt</h4>
    <form method="GET" action="/prostokat">
    <input class="form-control mb-2" type="number" name="a" placeholder="Podaj bok a" required>
    <input class="form-control mb-2" type="number" name="b" placeholder="Podaj bok b" required>
    <button class="btn btn-primary w-100">Oblicz</button>
    </form>
    </div>
      `);
    }
  }
  else if (path === '/kwadrat') {
    if (query.a) {
      const a = parseFloat(query.a);
      const pole = a * a;
      const obwod = 4 * a;
      res.write(`
    <div class="card text-center">
    <div class="card-header bg-success text-white"><h4>Kwadrat</h4></div>
    <div class="card-body">
    <p>a: ${a}</p>
    <p>Pole: ${pole}</p>
    <p>Obwód: ${obwod}</p>
    <a href="/kwadrat" class="btn btn-secondary mt-2">Wróć</a>
    </div>
    </div>
      `);
    } else {
      res.write(`
    <div class="card">
    <h4 class="card-title mb-3">Kwadrat</h4>
    <form method="GET" action="/kwadrat">
    <input class="form-control mb-2" type="number" name="a" placeholder="Podaj bok a" required>
    <button class="btn btn-success w-100">Oblicz</button>
    </form>
</div>
      `);
    }
  }
  else if (path === '/trojkat') {
    if (query.a && query.b && query.c) {
      const a = parseFloat(query.a);
      const b = parseFloat(query.b);
      const c = parseFloat(query.c);
      if (a + b > c && a + c > b && b + c > a) {
        const p = (a + b + c) / 2;
        const pole = Math.sqrt(p * (p - a) * (p - b) * (p - c));
        const obwod = a + b + c;
        res.write(`
        <div class="card text-center">
        <div class="card-header bg-danger text-white"><h4>Trójkąt</h4></div>
        <div class="card-body">
        <p>a: ${a}</p>
        <p>b:${b}</p>
        <p>c:${c}</p>
        <p>Pole: ${pole.toFixed(2)}</p>
        <p>Obwód: ${obwod}</p>
        <a href="/trojkat" class="btn btn-secondary mt-2">Wróć</a>
        </div>
        </div>
        `);
      } else {
        res.write(`<div class="alert alert-danger text-center">Z tych boków nie da się zbudować trójkąta.</div>
          <a href="/trojkat" class="btn btn-secondary mt-2">Wróć</a>`);
      }
    } else {
      res.write(`
    <div class="card">
    <h4 class="card-title mb-3">Trójkąt</h4>
    <form method="GET" action="/trojkat">
    <input class="form-control mb-2" type="number" name="a" placeholder="Podaj bok a" required>
    <input class="form-control mb-2" type="number" name="b" placeholder="Podaj bok b" required>
    <input class="form-control mb-2" type="number" name="c" placeholder="Podaj bok c" required>
    <button class="btn btn-danger w-100">Oblicz</button>
    </form>
    </div>
      `);
    }
  }

  res.write(`
    </div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
  </body>
  </html>
  `);

  res.end();
});

server.listen(port, host, () => {
  console.log(`Serwer działa na http://${host}:${port}`);
});
