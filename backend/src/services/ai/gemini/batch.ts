export function batchRows<T>(rows: T[], batchSize = 5): T[][] {
  const batches: T[][] = [];

  for (let index = 0; index < rows.length; index += batchSize) {
    batches.push(rows.slice(index, index + batchSize));
  }

  return batches;
}

// Create batches based on prompt size (approximate) and a max row cap.
export function chunkByPromptSize(rows: Record<string, string>[], maxRowsPerRequest = 100, maxPromptSize = 25000): Record<string, string>[][] {
  const batches: Record<string, string>[][] = [];
  let current: Record<string, string>[] = [];
  let currentSize = 0;

  for (const row of rows) {
    const rowStr = JSON.stringify(row);
    const rowSize = rowStr.length;

    // if adding this row would exceed either limit, start a new batch
    if (current.length >= maxRowsPerRequest || currentSize + rowSize > maxPromptSize) {
      if (current.length) batches.push(current);
      current = [];
      currentSize = 0;
    }

    current.push(row);
    currentSize += rowSize;
  }

  if (current.length) batches.push(current);

  return batches;
}
