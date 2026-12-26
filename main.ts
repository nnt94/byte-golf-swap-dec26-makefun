import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = readdirSync(input)[0];
const data = readFileSync(input + '/' + file, 'utf8');
writeFileSync(output + '/' + file.replace(/in$/, 'out'), data.replace(/([^\n])([^\n])/ug, '$2$1'));
