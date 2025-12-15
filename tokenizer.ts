import { earnPoints, redeemPoints, type Result } from "./domain.ts";


function tokenize(line: string): string[]{
  const tokens: string[] = [];
  const regex = /'([^']*)'|"([^"]*)"|(\S+)/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    tokens.push(match[1] ?? match[2] ?? match[3]);
  }

  return tokens;
}

type Command = 'redeem' | 'earn';
type CommandSpec = {
    argTypes: ('string' | 'number')[],
    func: (...args) => Result[],
}

const commands = ['redeem', 'earn'];
const commandsSpec: Record<Command, CommandSpec> = {
    redeem: {
        argTypes: ['string', 'number'],
        func: redeemPoints
    },
    earn: {
        argTypes: ['string', 'number'],
        func: earnPoints
    }
}

export function executeLine(line :string) : Result[] {
    const tokens = tokenize(line);

    if(tokens.length === 0){
        return [{
            type: 'error',
            message: 'empty line'
        }]
    }

    if(!commands.includes(tokens[0])){
        return [{
            type: 'error',
            message: `Unknown command ${tokens[0]} known commands: ${commands.join(',')}`
        }]
    }

    const commandSpec = commandsSpec[tokens[0] as Command]

    if(tokens.length-1 !== commandSpec.argTypes.length){
        return [{
            type: 'error',
            message: `Wrong number of parameters for ${tokens[0]} correct: ${commandSpec.argTypes.length} , provided ${tokens.length-1}`
        }]
    }

    const parsedArgs: (string| number)[] = [];

    for(let index=0; index< commandSpec.argTypes.length; index+=1){
        const argType = commandSpec.argTypes[index]
        
        if(argType === 'string'){
            parsedArgs.push(tokens[index+1] as string)
            continue;
        }

        if(argType === 'number'){
            const parsed = parseFloat(tokens[index+1]);
            if(Number.isNaN(parsed)){
                return [{
                    type: 'error',
                    message: `${tokens[index+1]} is not a number`
                }]
            }
            parsedArgs.push(parsed)
            continue;
        }

        return [{
            type: 'error',
            message: `Unsupported arg type ${argType}`
        }]

    }

    return commandSpec.func(...parsedArgs);
}