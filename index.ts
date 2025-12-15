import readline from 'node:readline';
import { executeLine } from './tokenizer.ts';

const rl = readline.createInterface({ 
    input: process.stdin
 });

rl.on('line', line => {
    const result = executeLine(line);
    for(let resultLine of result){
        process.stdout.write(`${resultLine.type} ::: ${resultLine.message}\n`)
    }
});