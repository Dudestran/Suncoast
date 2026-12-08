import test from 'node:test';
import assert from 'node:assert';
import { validate } from './validate.js';
test('valid phone', () => assert.ok(validate({ name: 'Test User', method: 'phone', contact: '+91 98765 43210', propertyType: 'home' }).ok));
test('missing fields', () => assert.deepEqual(Object.keys(validate({}).errors), ['name', 'method', 'contact', 'propertyType']));
test('bad email', () => assert.ok(validate({ name: 'Test', method: 'email', contact: 'a@b', propertyType: 'hotel' }).errors.contact));
