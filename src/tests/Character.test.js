import Character from '../Character.js';

describe('Character', () => {
  test('should create character', () => {
    const char = new Character('Test', 100);
    expect(char.name).toBe('Test');
    expect(char.attack).toBe(100);
  });

  test('attack depends on distance', () => {
    const char = new Character('Test', 100);

    char.distance = 1;
    expect(char.attack).toBe(100);

    char.distance = 2;
    expect(char.attack).toBe(90);

    char.distance = 3;
    expect(char.attack).toBe(80);

    char.distance = 4;
    expect(char.attack).toBe(70);

    char.distance = 5;
    expect(char.attack).toBe(60);
  });

  test('attack is zero beyond 5 cells', () => {
    const char = new Character('Test', 100);

    char.distance = 6;
    expect(char.attack).toBe(0);

    char.distance = 10;
    expect(char.attack).toBe(0);
  });

  test('stoned reduces attack', () => {
    const char = new Character('Test', 100);
    char.stoned = true;

    char.distance = 1;
    expect(char.attack).toBe(100);

    char.distance = 2;
    expect(char.attack).toBe(85);

    char.distance = 3;
    expect(char.attack).toBe(72);

    char.distance = 4;
    expect(char.attack).toBe(60);

    char.distance = 5;
    expect(char.attack).toBe(48);
  });

  test('attack cannot be negative with stoned', () => {
    const char = new Character('Test', 10);
    char.stoned = true;

    char.distance = 5;
    expect(char.attack).toBe(0);

    char.distance = 10;
    expect(char.attack).toBe(0);
  });

  test('distance validation', () => {
    const char = new Character('Test', 100);
    expect(() => { char.distance = 0; }).toThrow('Distance cannot be less than 1');
  });
});
