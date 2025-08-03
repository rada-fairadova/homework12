export default class Character {
  constructor(name, attack) {
    this.name = name;
    this._attack = attack;
    this._stoned = false;
    this._distance = 1;
  }

  get stoned() {
    return this._stoned;
  }

  set stoned(value) {
    this._stoned = Boolean(value);
  }

  get attack() {
    if (this.distance > 5) return 0;

    let attackValue = this._attack * (1 - (this.distance - 1) * 0.1);

    if (this.stoned) {
      const penalty = (Math.log2(this.distance) * 5).toFixed(1);
      attackValue -= parseFloat(penalty);
    }

    const result = Math.round(attackValue);
    return result > 0 ? result : 0;
  }

  set attack(value) {
    this._attack = value;
  }

  get distance() {
    return this._distance;
  }

  set distance(value) {
    if (value < 1) {
      throw new Error('Distance cannot be less than 1');
    }
    this._distance = value;
  }
}
