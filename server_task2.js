/**
 * Homework Task 2 - Node.js Web Server
 * Serves external HTML files using fs module
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html');

  let filePath = '';

  if (req.url === '/' || req.url === '/home') {
    filePath = path.join(__dirname, 'pages', 'home.html');
  } else if (req.url === '/about') {
    filePath = path.join(__dirname, 'pages', 'about.html');
  } else if (req.url === '/contact') {
    filePath = path.join(__dirname, 'pages', 'contact.html');
  } else {
    res.writeHead(404);
    res.end('<h1>Invalid Request!</h1>');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end('<h1>Server Error</h1>');
    } else {
      res.writeHead(200);
      res.end(data);
    }
  });
});

server.listen(PORT, () => {
  console.log(`The NodeJS server on port ${PORT} is now running....`);
});
