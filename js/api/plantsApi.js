export async function dataFetch() {
  try {
    // console.log("fech strated");
    // new Response(null, { status: 500 });
    const response = await fetch("./data/plants.json");

    // console.log("http status", response.status);
    // console.log("http ok", response.ok);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Plants not found. Please try again.");
      }
      if (response.status === 500) {
        throw new Error("Server error. we're working to fix it.");
      }
      throw new Error("Something went wrong. Please try again.");
    }
    const plants = await response.json();
    localStorage.setItem("data", JSON.stringify(plants));
    console.log("data received:", plants);
    return plants;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}
