export async function register() {
  console.log(`\n🔧 [Instrumentation] register() called, NEXT_RUNTIME=${process.env.NEXT_RUNTIME}\n`);
  const { test } = await import("./test");
  console.log(test());
}
