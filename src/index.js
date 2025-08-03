import Magician from './Magician.js';
import Daemon from './Daemon.js';

const merlin = new Magician('Merlin');
const lucifer = new Daemon('Lucifer');

merlin.distance = 2;
console.log(`Merlin attack at distance 2: ${merlin.attack}`);

lucifer.distance = 3;
lucifer.stoned = true;
console.log(`Lucifer stoned attack at distance 3: ${lucifer.attack}`);
