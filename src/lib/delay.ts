export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function simulateLatency(): Promise<void> {
    return sleep(500 + Math.random() * 500);
}
