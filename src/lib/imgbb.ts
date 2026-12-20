import { ENVIRONMENTVARIABLES } from "@/app/env";

type UploadImageResponse = {
  success: boolean;
  data: {
    url: string;
    display_url: string;
    delete_url: string;
  };
};

export const uploadImageToImgBB = async (
  file: File,
): Promise<string | false> => {
  if (!file) {
    throw new Error("Image file is required");
  }

  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(
    `https://api.imgbb.com/1/upload?key=${ENVIRONMENTVARIABLES.imgbbApi}`,
    {
      method: "POST",
      body: formData,
    },
  );

  const result: UploadImageResponse = await response.json();

  if (!response.ok || !result.success) {
    return false;
  }
  console.log(result.data.url)
  return result.data.url;
};
