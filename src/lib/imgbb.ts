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
  file: File | undefined
): Promise<string | false> => {
  if (!file) {
    return false;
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
  return result.data.url;
};
