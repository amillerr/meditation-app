export async function fakePurchase(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 1200));
}

