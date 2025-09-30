// export function sing() {
//   console.log("Singing a song!");
// }

export class Singer {
  constructor(name) {
    this.name = name;
  }

  sing() {
    console.log(`${this.name} is singing a song!`);
  }
}
