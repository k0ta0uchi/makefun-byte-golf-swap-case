// swap letter case only
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
let i=process.env.MAKEFUN_INPUT_DIR??'/input',o=process.env.MAKEFUN_OUTPUT_DIR??'/output',n=readdirSync(i)[0];
writeFileSync(o+'/'+n.slice(0,-2)+'out',readFileSync(i+'/'+n).map(c=>((c|32)-97>>>0)<26?c^32:c));