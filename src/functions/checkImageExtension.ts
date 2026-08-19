const ImageExtensions = [".jpeg", ".jpg", ".png", ".webp"];

export default function checkImageExtension(url: string) {
  let flag = false;
  for (const value of ImageExtensions) {
    if (url.endsWith(value)) {
      flag = true;
      break;
    }
  }

  return flag;
}
