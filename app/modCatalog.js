const OWNER = "adityasingh-developer";
const REPO = "storage-of-packs";
const BRANCH = "main";
const API = `https://api.github.com/repos/${OWNER}/${REPO}/contents`;
const RAW = `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}`;
const CDN = `https://cdn.jsdelivr.net/gh/${OWNER}/${REPO}@${BRANCH}`;

const editions = ["bedrock", "roblox"];
const imageTypes = ["avif", "gif", "jpeg", "jpg", "png", "webp"];
const packTypes = ["jar", "mcaddon", "mcpack", "mcworld", "zip"];

export function formatFolderTitle(name) {
  return name
    .split(/[\s-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatFileSize(bytes) {
  if (!bytes) return "not-given";
  if (bytes < 1024) return `${bytes} B`;

  const mb = bytes / 1024 / 1024;
  return `${mb.toFixed(mb >= 10 ? 0 : 1)} MB`;
}

function cleanPath(value) {
  return String(value)
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
}

function cleanRoute(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function extension(name) {
  return name.split(".").pop().toLowerCase();
}

function sameFolderName(a, b) {
  const clean = (value) => value.toLowerCase().replace(/[\s-_]+/g, "");
  return clean(a) === clean(b);
}

function normalizeLinks(links) {
  if (!links || typeof links !== "object") return [];
  if (Array.isArray(links)) {
    return links
      .filter((link) => link?.href)
      .map((link) => ({ label: link.label || "External", href: link.href }));
  }

  return Object.entries(links)
    .filter(([, href]) => typeof href === "string")
    .map(([label, href]) => ({ label, href }));
}

async function githubJson(path) {
  try {
    const response = await fetch(`${API}/${cleanPath(path)}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 300 },
    });

    return response.ok ? await response.json() : null;
  } catch (error) {
    console.error(`GitHub API failed for ${path}:`, error);
    return null;
  }
}

async function rawText(path) {
  try {
    const response = await fetch(`${RAW}/${cleanPath(path)}`, { next: { revalidate: 300 } });
    return response.ok ? await response.text() : "";
  } catch {
    return "";
  }
}

async function rawJson(path) {
  try {
    const text = await rawText(path);
    return text ? JSON.parse(text) : {};
  } catch {
    return {};
  }
}

async function list(path) {
  const data = await githubJson(path);
  return Array.isArray(data) ? data : [];
}

async function resolveModId(edition, modId) {
  const folders = await list(edition);
  return folders.find((item) => item.type === "dir" && sameFolderName(item.name, modId))?.name || modId;
}

export async function readModRecord(edition, modId) {
  const selectedEdition = editions.includes(edition) ? edition : "bedrock";
  const selectedModId = await resolveModId(selectedEdition, cleanRoute(modId));
  const root = `${selectedEdition}/${selectedModId}`;
  const info = await rawJson(`${root}/info.json`);
  const files = await list(root);
  const images = await list(`${root}/images`);
  const descFile = info.descriptionFile || info.bigDescription || info.longDescription || "description.txt";
  const downloadFile =
    files.find((file) => file.type === "file" && file.name === info.downloadFile) ||
    files.find((file) => file.type === "file" && packTypes.includes(extension(file.name)));

  return {
    edition: selectedEdition,
    modId: selectedModId,
    name: info.name || formatFolderTitle(selectedModId),
    semiDescription: info.semiDescription || info.description || "not-given",
    links: normalizeLinks(info.links),
    description: (await rawText(`${root}/${descFile}`)) || "not-given",
    images: images
      .filter((file) => file.type === "file" && imageTypes.includes(extension(file.name)))
      .map((file) => ({
        alt: formatFolderTitle(file.name.replace(/\.[^/.]+$/, "")),
        src: `${CDN}/${cleanPath(`${root}/images/${file.name}`)}`,
      })),
    download: downloadFile
      ? {
          fileName: downloadFile.name,
          fileSize: downloadFile.size,
          downloadHref: `${RAW}/${cleanPath(`${root}/${downloadFile.name}`)}`,
        }
      : null,
  };
}

export async function readPublishedModRecords(edition = "bedrock") {
  const selectedEdition = editions.includes(edition) ? edition : "bedrock";
  const folders = await list(selectedEdition);
  const records = await Promise.all(
    folders
      .filter((item) => item.type === "dir")
      .map((folder) => readModRecord(selectedEdition, folder.name)),
  );

  return records.filter(Boolean);
}
