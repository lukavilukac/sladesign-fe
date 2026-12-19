import { createServer } from 'node:http';
import { deflateSync, crc32 } from 'node:zlib';
import { apiResponse } from './catalog.mjs';

let categoryCount = 5;
let refuse = false;

const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');

    // Product, category and page images. next/image resizes them, so they must be real pictures.
    if (/^\/(storage|images)\//.test(url.pathname)) {
        res.writeHead(200, { 'Content-Type': 'image/png' });
        return res.end(picture);
    }
    // Tests choose how many categories the shop has.
    if (url.pathname === '/test/categories') {
        categoryCount = Number(url.searchParams.get('count'));
        res.writeHead(204);
        return res.end();
    }

    // Like the real API when it gets too many requests.
    if (url.pathname === '/test/refuse') {
        refuse = url.searchParams.get('on') === 'true';
        res.writeHead(204);
        return res.end();
    }
    if (refuse) {
        res.writeHead(429, { 'Content-Type': 'application/json' });
        return res.end('{}');
    }

    // Never forward test requests to an external API or accept real orders. Like the real API, categories are limited to 5 by default.
    const count = Math.min(categoryCount, Number(url.searchParams.get('limit') ?? 5));
    const data = req.method === 'GET' ? apiResponse(url.pathname, req.headers.locale, count) : null;
    res.writeHead(data === null ? 404 : 200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
});

function png(width, height, color) {
    const chunk = (type, data) => {
        const body = Buffer.concat([Buffer.from(type), data]);
        const size = Buffer.alloc(4);
        const check = Buffer.alloc(4);
        size.writeUInt32BE(data.length);
        check.writeUInt32BE(crc32(body));
        return Buffer.concat([size, body, check]);
    };
    const header = Buffer.alloc(13);
    header.writeUInt32BE(width, 0);
    header.writeUInt32BE(height, 4);
    header.set([8, 2], 8); // 8 bits, RGB
    const row = Buffer.concat([Buffer.from([0]), Buffer.concat(Array(width).fill(Buffer.from(color)))]);

    return Buffer.concat([
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
        chunk('IHDR', header),
        chunk('IDAT', deflateSync(Buffer.concat(Array(height).fill(row)))),
        chunk('IEND', Buffer.alloc(0))
    ]);
}

const picture = png(400, 500, [214, 160, 160]);
server.listen(4010, '127.0.0.1');
