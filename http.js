const http = require('http');
const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.end("welcome to our homepage")
    return
  }

  if (req.url === '/about') {
    res.end('This is the about page')
    return
  }

  res.end(`<h1>oops, nothing is here sorry</h1>`)
})


server.listen(5000);