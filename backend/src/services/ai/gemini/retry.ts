export async function withRetry<T>(operation: () => Promise<T>, retries = 3): Promise<T> {
  let attempt = 0;

  while (attempt < retries) {
    try {
      return await operation();
    } catch (error) {
      attempt += 1;

      if (attempt >= retries) {
        throw error;
      }
    }
  }

  throw new Error('Retry attempts exhausted');
}
