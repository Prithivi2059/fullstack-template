import cloudinary from "@/config/cloudinary.config.js";
import logger from "@/lib/logger.lib.js";
import APIError from "./api-error.lib.js";
import type { UploadApiErrorResponse, UploadApiResponse } from "cloudinary";

export const uploadToCloudinary = async (
  fileBuffer: Buffer,
  folder: string = "profile",
): Promise<{ url: string; public_id: string }> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "auto", // better than forcing png
      },
      (error?: UploadApiErrorResponse, result?: UploadApiResponse) => {
        if (error) {
          logger.error("Cloudinary upload failed", { error });
          return reject(new APIError(500, "Cloudinary upload failed"));
        }

        if (!result?.secure_url || !result.public_id) {
          return reject(
            new APIError(500, "Cloudinary upload failed: Invalid response"),
          );
        }

        resolve({
          url: result.secure_url,
          public_id: result.public_id,
        });
      },
    );

    stream.end(fileBuffer);
  });
};

export const deleteFromCloudinary = async (
  publicId?: string,
): Promise<boolean> => {
  if (!publicId) return false;

  try {
    const result = await cloudinary.uploader.destroy(publicId);

    // Cloudinary returns { result: "ok" } on success
    if (result.result !== "ok") {
      logger.warn("Cloudinary deletion failed", {
        publicId,
        result,
      });
      return false;
    }

    return true;
  } catch (error) {
    logger.error("Cloudinary deletion error", {
      publicId,
      error,
    });
    return false;
  }
};
