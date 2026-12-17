// Aplikacja startowa modułu 6: strona z tekstem wersji i licznik odwiedzin w woluminie /data.
// Trasa /crash kończy proces z kodem 1 — do eksperymentów z polityką restartu (poziom 47).
const http = require("http");
const fs = require("fs");

const PORT = 3000;
const file = "/data/counter.txt";
const greeting = "Cześć z Release Day!";

function readCount() {
  if (!fs.existsSync(file)) {
    return 0;
  }
  return Number(fs.readFileSync(file, "utf8")) || 0;
}

// Bez prawa zapisu do woluminu aplikacja nie ma po co działać: kończymy z kodem 1, polityka restartu uruchomi ją ponownie
try {
  fs.writeFileSync(file, String(readCount()));
} catch (err) {
  console.log("Nie mogę zapisać licznika: " + err.code + " " + file);
  process.exit(1);
}

http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (req.url === "/crash") {
    console.log("Trasa /crash: proces kończy się z kodem 1");
    res.end("Awaria na żądanie\n");
    setTimeout(() => process.exit(1), 50);
    return;
  }
  const count = readCount() + 1;
  fs.writeFileSync(file, String(count));
  res.end(greeting + " Odwiedzin: " + count + "\n");
}).listen(PORT, () => {
  console.log("Aplikacja nasłuchuje na porcie " + PORT);
});
