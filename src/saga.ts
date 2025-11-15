export type SagaStep = {
  name: string;
  action: () => Promise<string>;
  compensation: () => Promise<string>;
};

export class Saga {
  constructor(private steps: SagaStep[]) {}

  async run() {
    console.log("🔥 Saga started...\n");
    const executedSteps: SagaStep[] = [];

    for (const step of this.steps) {
      try {
        console.log(`➡️  Running: ${step.name}`);
        const result = await step.action();
        console.log(`   ✅ Success: ${result}\n`);
        executedSteps.push(step);
      } catch (err) {
        console.log(`   ❌ Failed: ${step.name}`);
        console.log("   ⚠️ Starting compensation...\n");
        await this.runCompensation(executedSteps);
        console.log("💀 Saga finished with FAILURE");
        return;
      }
    }

    console.log("🎉 Saga completed successfully!");
  }

  private async runCompensation(steps: SagaStep[]) {
    for (const step of [...steps].reverse()) {
      console.log(`➡️  Undo: ${step.name}`);
      const result = await step.compensation();
      console.log(`   🔄 Compensation OK: ${result}\n`);
    }
  }
}
