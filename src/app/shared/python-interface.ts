/** Provides type definitions for the page-worker interface */

/** Message from the page to the worker */
export type PageMessage = {
    /** id of the simulation */
    id: number;
    /** python script */
    script: string;
    type: 'start';
} | {
    id: number;
    type: 'step';
} | {
    id: number;
    type: 'run';
} | {
    id: number;
    type: 'stepMultiple';
    intervalValue: number;
    intervalUnit: string;
} | {
    id: number;
    type: 'reset';
};

export type WorkerMessageStatus =
    'loading' | 'starting' | 'complete'  | 'error' | 'stdout' | 'stderr';

/** Message from the worker to the page */
export interface WorkerMessage {
    /** id of the simulation */
    id: number;
    /** type of update */
    status: WorkerMessageStatus;
    /** content of the message */
    value?: any;
}
