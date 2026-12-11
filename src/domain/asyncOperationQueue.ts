export type AsyncOperationQueue = {
  run<T>(operation: () => Promise<T>): Promise<T>;
};

/** Runs asynchronous operations in invocation order without poisoning the queue on failure. */
export function createAsyncOperationQueue(): AsyncOperationQueue {
  let tail: Promise<void> = Promise.resolve();
  return {
    run<T>(operation: () => Promise<T>): Promise<T> {
      const result = tail.then(operation, operation);
      tail = result.then(() => undefined, () => undefined);
      return result;
    }
  };
}
