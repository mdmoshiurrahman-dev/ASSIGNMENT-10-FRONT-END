import { ENVIRONMENTVARIABLES } from "@/app/env";

export const uploadToCloudinary = async (
  file: File,
): Promise<{
  url: string;
  publicId: string;
  resourceType: string;
  originalFilename: string;
  size: number;
  format: string;
}> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append(
    "upload_preset",
    ENVIRONMENTVARIABLES.cloudinaryUploadPreset as string,
  );

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${ENVIRONMENTVARIABLES.cloudinaryCloudName}/raw/upload`,
    {
      method: "POST",
      body: formData,
    },
  );
  const result = await response.json();
  return {
    url: result.secure_url,
    publicId: result.public_id,
    resourceType: result.resource_type,
    originalFilename: result.original_filename,
    size: result.bytes,
    format: result.format,
  };
};
