// class Mutex {
//     private chain> = Promise.resolve();
//     run<T>(job: () => Promise<T>): Promise<T> {
//         const run = this.chain.then(job, job);
//         this.chain = run.catch(() => { });
//         return run;
//     }
// }

// export const dbMutex = new Mutex();

class Mutex {
    private chain: Promise<void> = Promise.resolve();

    run<T>(job: () => Promise<T> | T): Promise<T> {
        const p = this.chain.then(job);
        this.chain = p.then(() => { }, () => { });
        return p;
    }
}
export const dbMutex = new Mutex();
