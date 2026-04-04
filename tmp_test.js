const runTest = async () => {
  try {
    const res = await fetch("https://router.huggingface.co/hf-inference/models/HuggingFaceH4/zephyr-7b-beta", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inputs: "What is 2+2?" }),
    });
    const data = await res.json();
    console.log("HF Router:", data);
  } catch (e) {
    console.log("Error", e);
  }
}
runTest();
