import { generate } from "./src/index.mjs";

function randomInRange(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Edit this object to try other combinations.
const payload = {
	template: "common:landscape",
	shader: "moire",
	colors: ["#357CA8", "#359B91", "#87BE7F", "#C0C46C", "#EBE096"],
	seed: randomInRange(0, 4294967295), // 0 <= value <= 4294967295
	contrast: 0.99, // 0-1: soft or hard lines
	count: 512, // 1 <= value <= 512
	falloff: 64, // 0 <= value <= 64
	rotation: 1200, // -3600 <= value <= 3600
	// effects: [{ type: "glass" }],
};

const response = await generate(payload);
const contentType = response.headers.get("content-type") ?? "";

console.log(`${response.status} ${response.statusText}`);

if (contentType.includes("application/json")) {
	console.dir(await response.json(), { depth: null });
} else {
	console.log(await response.text());
}
