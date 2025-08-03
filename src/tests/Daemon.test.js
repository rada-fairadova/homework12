import Daemon from '../Daemon.js';

test('Daemon creation', () => {
  const daemon = new Daemon('Lucifer');
  expect(daemon.name).toBe('Lucifer');
  expect(daemon.type).toBe('Daemon');
  expect(daemon.attack).toBe(100);
  expect(daemon.stoned).toBe(false);
});

test('Daemon stoned attack', () => {
  const daemon = new Daemon('Lucifer');
  daemon.stoned = true;
  daemon.distance = 2;
  expect(daemon.attack).toBe(85);
});
