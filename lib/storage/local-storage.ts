import { randomBytes } from "crypto";
import { mkdir, readdir, stat, unlink, writeFile } from "fs/promises";
import path from "path";
import type { StorageAdapter, UploadInput } from "./types";

const ALLOWED = new Map([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/gif", ".gif"],
]);

const MAX_BYTES = 5 * 1024 * 1024;

function uploadRoot() {
  const configured = process.env.UPLOAD_DIR || "public/uploads";
  return path.resolve(process.cwd(), configured);
}

function publicBase() {
  const base = process.env.UPLOAD_PUBLIC_BASE || "/uploads";
  return base.endsWith("/") ? base.slice(0, -1) : base;
}

const SKIP_DIRS = new Set(["gallery", "galleryimages", "shared-gallery", "pagebanner"]);

async function collectImages(root: string, urlBase: string, only?: readonly string[], shallow = false) {
  const images: { url: string; path: string; mtime: number }[] = [];
  async function walk(directory: string, urlPath: string) {
    const entries = await readdir(directory, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return [];
      throw error;
    });
    for (const entry of entries) {
      if (SKIP_DIRS.has(entry.name.toLowerCase())) continue;
      const absolute = path.join(directory, entry.name);
      const nextUrl = `${urlPath}/${entry.name}`;
      if (entry.isDirectory()) {
        if (shallow) continue;
        if (only && urlPath === urlBase && !only.includes(entry.name)) continue;
        await walk(absolute, nextUrl);
        continue;
      }
      if (!entry.isFile() || !/\.(jpe?g|png|webp|gif)$/i.test(entry.name)) continue;
      if (/award/i.test(entry.name)) continue;
      const info = await stat(absolute).catch(() => null);
      if (!info) continue;
      images.push({ url: nextUrl, path: nextUrl, mtime: info.mtimeMs });
    }
  }
  await walk(root, urlBase);
  return images;
}

function assertInsideRoot(target: string) {
  const root = uploadRoot();
  const resolved = path.resolve(target);
  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
    throw new Error("Invalid upload path");
  }
  return resolved;
}

export const localStorageAdapter: StorageAdapter = {
  async upload(input: UploadInput) {
    const ext = ALLOWED.get(input.mimeType);
    if (!ext) {
      throw new Error("Only JPG, PNG, WEBP, and GIF images are allowed");
    }
    if (input.buffer.length > MAX_BYTES) {
      throw new Error("Image must be 5 MB or smaller");
    }
    if (!["blogs", "locations", "general"].includes(input.folder)) {
      throw new Error("Invalid upload folder");
    }

    const filename = `${Date.now()}-${randomBytes(8).toString("hex")}${ext}`;
    const directory = assertInsideRoot(path.join(uploadRoot(), input.folder));
    const absolute = assertInsideRoot(path.join(directory, filename));
    try {
      await mkdir(directory, { recursive: true });
      await writeFile(absolute, input.buffer, { flag: "wx" });
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code === "EACCES" || code === "EPERM") {
        throw new Error("Upload directory is not writable");
      }
      if (code === "EEXIST") {
        throw new Error("Could not store the image. Try again");
      }
      throw new Error("Could not store the image");
    }
    const url = `${publicBase()}/${input.folder}/${filename}`;
    return { path: url, url };
  },

  async list() {
    const uploads = await collectImages(uploadRoot(), publicBase(), ["blogs", "locations", "general"]);
    const assets = await collectImages(path.resolve(process.cwd(), "public/images"), "/images", undefined, true);
    uploads.sort((a, b) => b.mtime - a.mtime);
    assets.sort((a, b) => b.mtime - a.mtime);
    const seen = new Set<string>();
    return [...uploads, ...assets]
      .filter((image) => {
        if (seen.has(image.url)) return false;
        seen.add(image.url);
        return true;
      })
      .map(({ url, path: publicPath }) => ({ url, path: publicPath }));
  },

  async delete(publicPath: string) {
    if (!publicPath || !publicPath.startsWith(`${publicBase()}/`)) return;
    const relative = publicPath.slice(publicBase().length + 1);
    if (relative.includes("..") || path.isAbsolute(relative)) {
      throw new Error("Invalid file path");
    }
    const absolute = assertInsideRoot(path.join(uploadRoot(), relative));
    await unlink(absolute).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== "ENOENT") throw error;
    });
  },
};
