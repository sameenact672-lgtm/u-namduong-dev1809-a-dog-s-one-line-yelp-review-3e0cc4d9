import { mkdirSync, writeFileSync } from "node:fs";

const dogReview =
  "Four stars: the steak smelled life-changing, the staff called me handsome, and the floor fries were free, but I still wasn't allowed to eat the steak.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", dogReview + "\n", "utf8");
console.log(dogReview);
