const { Jimp } = require("jimp");
const path = require("path");

const FILE = path.join(__dirname, "../public/assets/Credit Bro Logo Peek over.png");
const THRESH = 230;

async function removeBg() {
  const img = await Jimp.read(FILE);
  const { width, height } = img.bitmap;
  const buf = img.bitmap.data;

  function idx(x, y) { return (y * width + x) * 4; }
  function isWhitish(x, y) {
    const i = idx(x, y);
    return buf[i] >= THRESH && buf[i+1] >= THRESH && buf[i+2] >= THRESH;
  }
  function makeTransparent(x, y) { buf[idx(x, y) + 3] = 0; }

  const visited = new Uint8Array(width * height);
  const queue = [];

  function enqueue(x, y) {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const k = y * width + x;
    if (visited[k]) return;
    if (!isWhitish(x, y)) return;
    visited[k] = 1;
    queue.push([x, y]);
  }

  enqueue(0, 0); enqueue(width - 1, 0);
  enqueue(0, height - 1); enqueue(width - 1, height - 1);

  let head = 0;
  while (head < queue.length) {
    const [x, y] = queue[head++];
    makeTransparent(x, y);
    enqueue(x+1,y); enqueue(x-1,y); enqueue(x,y+1); enqueue(x,y-1);
  }

  await img.write(FILE);
  console.log(`Done — ${queue.length} pixels made transparent`);
}

removeBg().catch(console.error);
