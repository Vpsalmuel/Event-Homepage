// // drummer.js
// export function playDrums() {
//   console.log("I am Playing drums!");
// }

export class Drummer {
  constructor(name) {
    this.name = name;
  }
  playDrums() {
    console.log(`${this.name} is playing drums!`);
  }
}
