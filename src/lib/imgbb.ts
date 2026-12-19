export async function uploadToImgbb(file: File, key: string) {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("key", key);

  const res = await fetch(`https://api.imgbb.com/1/upload`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  return data.data.url;
}