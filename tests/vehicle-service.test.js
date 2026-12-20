import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createDemoVehicleService } from '../platform/modules/vehicle-service.js';

let store;
beforeEach(() => {
  store = new Map();
  globalThis.localStorage = {
    getItem: key => store.has(key) ? store.get(key) : null,
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: key => store.delete(key)
  };
});

test('demo workspace seeds six clearly marked presentation records', async () => {
  const service = createDemoVehicleService('rgv-auto-group');
  const vehicles = await service.list();
  assert.equal(service.mode, 'demo');
  assert.equal(vehicles.length, 6);
  assert.ok(vehicles.every(vehicle => vehicle.id.startsWith('demo-')));
});

test('demo inventory supports create, update and delete', async () => {
  const service = createDemoVehicleService('rgv-auto-group');
  const created = await service.save({ year: 2021, make: 'Mazda', model: '3', mileage: 33000, status: 'available', locationId: 'pharr' });
  assert.equal((await service.list()).length, 7);

  await service.save({ ...created, price: 13900 });
  assert.equal((await service.list()).find(vehicle => vehicle.id === created.id).price, 13900);

  await service.remove(created.id);
  assert.equal((await service.list()).length, 6);
});

test('demo data is isolated by tenant namespace', async () => {
  const first = createDemoVehicleService('client-one');
  const second = createDemoVehicleService('client-two');
  const created = await first.save({ year: 2020, make: 'Ford', model: 'Escape', mileage: 50000, status: 'available', locationId: 'pharr' });
  assert.equal((await first.list()).length, 7);
  assert.equal((await second.list()).length, 6);
  assert.ok((await first.list()).some(vehicle => vehicle.id === created.id));
});

test('photo upload is explicitly unavailable in local demo mode', async () => {
  const service = createDemoVehicleService('rgv-auto-group');
  await assert.rejects(() => service.uploadPhoto(new Blob(['demo']), 'demo-vehicle'), /require Firebase setup/i);
});
