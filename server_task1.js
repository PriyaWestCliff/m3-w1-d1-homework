/**
 * Homework Task 1 - Node.js Web Server
 * Outputs content directly using response object
 */

const http = require('http');

const PORT = 5000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html');

  if (req.url === '/') {
    res.writeHead(200);
    res.end('<h1>Home Page.</h1>');
  } else if (req.url === '/about') {
    res.writeHead(200);
    res.end('<h1>About Page.</h1>');
  } else if (req.url === '/contact') {
    res.writeHead(200);
    res.end('<h1>Contact Page.</h1>');
  } else {
    res.writeHead(404);
    res.end('<h1>Invalid Request!</h1>');
  }
});

server.listen(PORT, () => {
  console.log(`The NodeJS server on port ${PORT} is now running....`);
});
