// Pause for the requested time; this is used to make demo loading and payment feel realistic.
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Add a random half-to-one-second delay to mock API responses.
export function simulateLatency(): Promise<void> {
    return sleep(500 + Math.random() * 500);
}
