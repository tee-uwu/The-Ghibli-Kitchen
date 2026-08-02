import fs from "fs";
import https from "https";
import path from "path";

const downloads = [
  {
    name: "bacon-eggs.jpg",
    url: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1200&auto=format&fit=crop"
  },
  {
    name: "red-bean-buns.jpg",
    url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=1200&auto=format&fit=crop"
  },
  {
    name: "pumpkin-pot-pie.jpg",
    url: "https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=1200&auto=format&fit=crop"
  }
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadFile(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: status code ${res.statusCode}`));
      }
      const fileStream = fs.createWriteStream(dest);
      res.pipe(fileStream);
      fileStream.on("finish", () => {
        fileStream.close();
        resolve();
      });
    }).on("error", reject);
  });
}

async function main() {
  for (const item of downloads) {
    const dest = path.resolve("src/assets", item.name);
    console.log(`Downloading ${item.name}...`);
    await downloadFile(item.url, dest);
    console.log(`Saved ${item.name} (${fs.statSync(dest).size} bytes)`);
  }
}

main().catch(console.error);
