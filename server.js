const http = require('http');
const url = require('url')
const monurl = 'https://www.youtube.comm/watch?v=oPDssaIOSkg#masection'
const parseUrl =url.parse(monurl, true)
console.log("ok",parseUrl.query);

console.log(parseUrl);

http.createServer((req, res)  => {
    res.writeHead(200, {
        'content-Type': 'text/html'

    })
    res.end('You are welcom')
}).listen(9000) 