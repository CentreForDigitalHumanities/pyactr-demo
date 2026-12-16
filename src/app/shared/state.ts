/**
 * Utilities for converting ACTRModel to a format that can be sent from the worker to the
 * client.
 */

import { ACTRModel } from "./actr-types";

export type MemoryChunk = {
    typeName: string,
    values: { [slot: string]: any }
};

export type ProductionRules = { [name: string]: string }

/** Describes the current state of an ACTRModel.
 *
 * Unlike the ACTRModel itself, this is just a data container, so it can be sent
 * to the client.
 * */
export type ModelState = {
    productions: ProductionRules,
    goal: MemoryChunk[],
    decmem: MemoryChunk[],
};

/** Convert the ACTRModel object to a ModelState */
export const getModelState = (model: ACTRModel): ModelState => {
    return {
        productions: serializeProductions(model.productions),
        goal: serializeDecMem(model.goal),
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
        data.push(serializeMemoryChunk(item));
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

