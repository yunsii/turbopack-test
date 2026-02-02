// ref: https://nextjs.org/docs/pages/guides/instrumentation
export async function register() {
  console.log("Registering instrumentation...", process.env.NEXT_RUNTIME);
  if (process.env.NEXT_RUNTIME === "nodejs") {
    console.log("Node.js runtime detected");
    globalThis._instrumentation_registered = true;
    console.log("🚀 ~ register ~ globalThis._instrumentation_registered:", globalThis._instrumentation_registered);
    console.log("Instrumentation successfully registered.", globalThis._instrumentation_registered);
  }
}
