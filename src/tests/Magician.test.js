import Magician from '../Magician.js';

test('Magician creation', () => {
  const mag = new Magician('Merlin');
  expect(mag.name).toBe('Merlin');
  expect(mag.type).toBe('Magician');
  expect(mag.attack).toBe(100);
  expect(mag.stoned).toBe(false);
});

test('Magician attack with distance', () => {
  const mag = new Magician('Merlin');
  mag.distance = 3;
  expect(mag.attack).toBe(80);
});
