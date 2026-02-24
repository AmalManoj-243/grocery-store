const http = require('http');
const ODOO_URL = 'http://115.246.240.218:369';
const DB = 'shan1';
function jsonRpc(url, params) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ jsonrpc: '2.0', method: 'call', id: Date.now(), params });
    const urlObj = new URL(url);
    const options = { hostname: urlObj.hostname, port: urlObj.port, path: urlObj.pathname, method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } };
    if (jsonRpc._cookies) options.headers['Cookie'] = jsonRpc._cookies;
    const req = http.request(options, (res) => {
      if (res.headers['set-cookie']) jsonRpc._cookies = res.headers['set-cookie'].map(c => c.split(';')[0]).join('; ');
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => { try { resolve(JSON.parse(body)); } catch (e) { reject(new Error('Parse')); } });
    });
    req.setTimeout(30000, () => { req.destroy(); reject(new Error('Timeout')); });
    req.on('error', reject); req.write(data); req.end();
  });
}

async function main() {
  await jsonRpc(`${ODOO_URL}/web/session/authenticate`, { db: DB, login: 'admin', password: 'admin' });

  // Exact same call the app makes
  const res = await jsonRpc(`${ODOO_URL}/web/dataset/call_kw`, {
    model: 'product.enquiry',
    method: 'search_read',
    args: [[]],
    kwargs: {
      fields: ['id', 'name', 'date', 'type', 'customer_name', 'customer_no', 'sale_price', 'product_name', 'details', 'create_date', 'action_taken', 'validated'],
      offset: 0,
      limit: 50,
      order: 'create_date desc',
    },
  });

  if (res.error) {
    console.log('ERROR:', JSON.stringify(res.error, null, 2));
  } else {
    console.log('Records:', JSON.stringify(res.result, null, 2));
  }
}
main().catch(e => console.error(e));
