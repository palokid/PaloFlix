export default async function getUrlBlob(url: string) {
  try {
    const response = await fetch(url);
    const blob = await response.blob();

    return blob;
  } catch (error) {
    if (error instanceof Error) {
      console.log("Error: ", error.message);
    }
    console.log("Error: ", String(error));
  }
}
