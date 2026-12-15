import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { BehaviorSubject, filter, merge, Subject, takeUntil } from 'rxjs';
import { Python } from '../shared/python';
import { WorkerMessage } from '../shared/python-interface';
import { ModelState } from '../shared/state';

let nextID = 0;

export type SimulationStage =
    | 'loading' // loading pyactr
    | 'script' // user script
    | 'stepper'; // interactive stepper
;

export type StageStatus =
    'idle' // waiting for input
    | 'running' // running Python code
    | 'error' // Python exited with error
    | 'interrupt' // user interrupted code execution
    | 'complete' // code running complete
;

export interface SimulationStatus {
    stage: SimulationStage,
    status: StageStatus,
}

export interface ConsoleEvent {
    type: 'out' | 'err';
    value: string;
}

export const isFinished = (status: SimulationStatus) =>
    ['interrupt', 'error', 'complete'].includes(status.status);


export class Simulation {
    id = nextID++;

    scriptConsole = signal<ConsoleEvent[]>([]);
    stepperConsole = signal<ConsoleEvent[]>([]);
    status$ = new BehaviorSubject<SimulationStatus>({ stage: 'loading', status: 'idle' });
    modelState = signal<ModelState | undefined>(undefined);

    private interrupt$ = new Subject<void>();
    private currentConsole = signal<WritableSignal<ConsoleEvent[]>>(this.scriptConsole);

    constructor(
        private python: Python,
        public code: string
    ) { }

    /** Run simulation code */
    start() {
        this.status$.next({ stage: 'loading', status: 'running' });
        const stopListening$ = merge(
            this.interrupt$,
            this.status$.pipe(filter(isFinished))
        );
        this.python.workerMessage$.pipe(
            takeUntil(stopListening$),
            filter(message => message.id == this.id), // only listen to this simulation
        ).subscribe(data => this.onWorkerMessage(data));

        this.python.postMessage({ id: this.id, script: this.code, type: 'start'});
    }

    /** Stop simulation. The simulation will stop listening to the Python worker.
     * TODO: also interrupt execution.
     */
    stop() {
        if (!this.interrupt$.closed) {
            this.python.stop();
            const currentStage = this.status$.value.stage;
            this.status$.next({ stage: currentStage, status: 'interrupt'});
            this.status$.complete();
            this.interrupt$.next();
            this.interrupt$.complete();
        }
    }

    step() {
        this.python.postMessage({ id: this.id, type: 'step' });
    }

    run() {
        this.python.postMessage({ id: this.id, type: 'run' });
    }

    stepMultiple(intervalValue: number, intervalUnit: string) {
        this.python.postMessage({
            id: this.id,
            type: 'stepMultiple',
            intervalValue: intervalValue,
            intervalUnit: intervalUnit
         });
    }

    private onWorkerMessage(data: WorkerMessage) {
        if (data.status === 'starting') {
            if (this.status$.value.stage !== 'stepper') {
                this.status$.next({ stage: 'script', status: 'running' });
            } else {
                this.status$.next({ stage: 'stepper', status: 'running' });
            }
        }
        if (data.status === 'stdout') {
            this.currentConsole().update((value) =>
                [...value, { type: 'out', value: data.value }]
            );
        }
        if (data.status === 'stderr') {
            this.currentConsole().update((value) =>
                [...value, { type: 'err', value: data.value }]
            );
        }
        if (data.status === 'complete') {
            this.interrupt$.complete();
            if (this.status$.value.stage == 'script') {
                if (data.value) {
                    this.modelState.set(data.value as ModelState);
                    this.status$.next({ stage: 'stepper', status: 'idle' });
                    this.currentConsole.set(this.stepperConsole);
                } else {
                    this.status$.next({ stage: 'script', status: 'complete' });
                    this.status$.complete();
                }
            } else if (this.status$.value.stage == 'stepper') {
                this.modelState.set(data.value as ModelState);
                this.status$.next({ stage: 'stepper', status: 'idle' });
            }
        }
        if (data.status === 'error') {
            // set console message
            const err = data.value as Error;
            this.currentConsole().update((value) =>
                [...value, { type: 'err' , value: err.message }]
            );
            // update simulation status
            const currentStage = this.status$.value.stage;
            this.status$.next({ stage: currentStage, status: 'error' });
            this.status$.complete();
            // close interrupt observable
            if (!this.interrupt$.closed) {
                this.interrupt$.complete();
            }
        }
    }
}

@Injectable()
export class SimulationManager {
    private python = inject(Python);

    current$ = new BehaviorSubject<Simulation | null>(null);

    /** Run a new simulation. Will stop the current simulation if there is one. */
    run(code: string) {
        this.current$.value?.stop();
        const simulation = new Simulation(this.python, code);
        this.current$.next(simulation);
        simulation.start();
    }

    stop(){
        this.current$.value?.stop();
    }
}
