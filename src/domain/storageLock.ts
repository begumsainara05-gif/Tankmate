let operationQueue: Promise<void> = Promise.resolve();

/**
 * Serializes local storage operations in this JavaScript runtime.
 * The queue recovers after failures so one rejected operation cannot block later work.
 */
export function withStorageLock<T>(operation: () => Promise<T>): Promise<T> {
  const result = operationQueue.then(operation, operation);
  operationQueue = result.then(() => undefined, () => undefined);
  return result;
}
