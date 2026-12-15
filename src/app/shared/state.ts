import { ACTRModel } from "./actr-types";

type MemoryChunk = {
    typeName: string,
    values: { [slot: string]: any }
};

export type ModelState = {
    productions: { [name: string]: string},
    goal: any,
    decmem: MemoryChunk[],
};

export const getModelState = (model: ACTRModel): ModelState => {
    return {
        productions: serializeProductions(model.productions),
        goal: serializeMemoryChunk(model.goal),
        decmem: serializeDecMem(model.decmem),
    }
}


const serializeProductions = (productions: any) => {
    const data: {[name: string]: any} = {}
    for (let [name, rule] of productions.items()) {
        data[name] = rule.__repr__()
    }
    return data;
}


const serializeDecMem = (decmem: any): MemoryChunk[] => {
    const data: MemoryChunk[] = [];
    for (let item of decmem) {
        const values: {[slot: string]: any} = {}
        for (let [slot, value] of item) {
            values[slot] = `${value}`;
        }
        data.push({ typeName: item.typename, values});
    }
    return data;
}


const serializeMemoryChunk = (chunk: any): MemoryChunk => {
    const values: {[slot: string]: any} = {}
    for (let [slot, value] of chunk) {
        values[slot] = `${value}`;
    }
    return { typeName: chunk.typename, values};
}

