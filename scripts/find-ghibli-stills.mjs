import fs from "fs";
import https from "https";
import path from "path";

function downloadBuffer(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadBuffer(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Status ${res.statusCode} for ${url}`));
      }
      const chunks = [];
      res.on('data', (d) => chunks.push(d));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

async function checkRange(prefix, count) {
  console.log(`Checking ${prefix}...`);
  for (let i = 1; i <= count; i++) {
    const num = String(i).padStart(3, '0');
    const url = `https://www.ghibli.jp/gallery/${prefix}${num}.jpg`;
    try {
      const buf = await downloadBuffer(url);
      console.log(`FOUND: ${url} (${buf.length} bytes)`);
      fs.writeFileSync(`scripts/temp_${prefix}_${num}.jpg`, buf);
    } catch (e) {
      // not found
    }
  }
}

async function main() {
  if (!fs.existsSync('scripts')) fs.mkdirSync('scripts');
  await checkRange('howl', 50);
  await checkRange('chihiro', 50);
  await checkRange('majo', 50);
}

main().catch(console.error);
