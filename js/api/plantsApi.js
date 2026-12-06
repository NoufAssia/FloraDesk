export async function dataFetch() {
  try {
    // console.log("fech strated");
    // new Response(null, { status: 500 });
    const response = await fetch("/data/plants.json");

    // console.log("http status", response.status);
    // console.log("http ok", response.ok);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Plantes introuvables. Veuillez réessayer. ${response.status}`);
      }
      if (response.status === 500) {
        throw new Error(`Erreur serveur. Nous travaillons à sa résolution. ${response.status}`);
      }
      throw new Error("Un problème est survenu. Veuillez réessayer.");
    }
    const data = await response.json();
    // console.log("data received:", data);
    return data.plants;
  } catch (error) {
    // console.error("API Error:", error);
    if (error instanceof TypeError) {
      throw new Error("Erreur réseau");
    }
    throw (error);
  }
}
