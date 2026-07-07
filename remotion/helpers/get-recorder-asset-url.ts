import { SERVER_PORT } from "../../config/server";

export const getRecorderAssetUrl = (src: string) => {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }

  if (src.startsWith("/")) {
    return `http://localhost:${SERVER_PORT}${src}`;
  }

  return `http://localhost:${SERVER_PORT}/${src}`;
};
