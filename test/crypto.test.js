const test = require('node:test');
const assert = require('node:assert/strict');
const { encryptPassword, comparePassword, decryptEmail } = require('../crypto');

test('encryptPassword returns a bcrypt hash and comparePassword validates it', async () => {
  const password = 'SuperSecret123!';
  const hash = await encryptPassword(password);

  assert.ok(typeof hash === 'string' && hash.length > 0);
  assert.equal(await comparePassword(password, hash), true);
  assert.equal(await comparePassword('wrong-password', hash), false);
});

test('decryptEmail returns the provided email value', () => {
  assert.equal(decryptEmail('user@example.com'), 'user@example.com');
});
