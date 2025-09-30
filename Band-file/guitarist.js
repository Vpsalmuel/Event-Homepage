// export function playGuiter() {
//   console.log("Playing guitar!");
// }

export class Guitarist {
  constructor(name) {
    this.name = name;
  }

  playGuitar() {
    console.log(`${this.name} is playing guitar!`);
  }
}
