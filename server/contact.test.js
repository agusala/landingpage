import test from 'node:test';
import assert from 'node:assert/strict';
import nodemailer from 'nodemailer';
import language from '../api/language.js';

test('selección de idioma sin guardar ubicación', () => {
  for (const [country, expected] of [['AR','es'], ['ES','es'], ['US','en'], ['BR','en'], [undefined,null]]) {
    language({ headers: { 'x-vercel-ip-country': country } }, {
      setHeader: (name, value) => assert.match(value, /no-store/),
      json: body => assert.equal(body.language, expected)
    });
  }
});

test('contacto con transporte simulado', async t => {
  Object.assign(process.env, {
    SMTP_HOST: 'smtp.example.org', SMTP_PORT: '587', SMTP_USER: 'sender@example.org',
    SMTP_PASS: 'test', MAIL_TO: 'inbox@example.org', FRONTEND_URL: 'https://example.org'
  });
  delete process.env.VERCEL;
  let sent;
  t.mock.method(nodemailer, 'createTransport', () => ({
    sendMail: async mail => {
      sent = mail;
      return { accepted: [mail.to] };
    }
  }));
  const { default: api } = await import('../api/contact.js');
  const server = api.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise(resolve => server.once('listening', resolve));
  const url = 'http://127.0.0.1:' + server.address().port;
  const fields = { nombre: 'Test', apellido: 'User', consulta: '<b>hello</b>', email: 'test@example.org' };
  const post = (body, origin = url) => fetch(url + '/api/contact', {
    method: 'POST', headers: { origin, 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
  assert.equal((await post(fields, 'https://other.example')).status, 403);
  assert.equal((await post({ ...fields, website: 'bot' })).status, 400);
  assert.equal((await post({ ...fields, email: 'bad' })).status, 400);
  assert.equal((await post({ ...fields, consulta: ' ' })).status, 400);
  assert.equal((await post({ ...fields, nombre: 'x'.repeat(101) })).status, 400);
  assert.equal(sent, undefined);
  assert.equal((await (await post(fields)).json()).ok, true);
  assert.equal(sent.to, process.env.MAIL_TO);
  assert.equal(sent.replyTo, fields.email);
  assert.match(sent.html, /&lt;b&gt;hello/);
  assert.equal((await post(fields)).status, 429);
});
