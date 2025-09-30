// import { playDrums } from "./drummer.js";
// import { playGuitar } from "./guitarist.js";
// import { sing } from "./singer.js";

// function newShow() {
//   playDrums();
//   playGuitar();
//   sing();
// }

// newShow();

import { Drummer } from "./drummer.js";
import { Guitarist } from "./guitarist.js";
import { Singer } from "./singer.js";

const drummer = new Drummer("Alex");
const guitarist = new Guitarist("Maya");
const singer = new Singer("Chris");

drummer.play();
guitarist.play();
singer.sing();
