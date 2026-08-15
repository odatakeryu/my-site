const fs = require("fs");
const path = require("path");

const srcDir = path.join(__dirname, "src");
const publicDir = path.join(__dirname, "public");

const commit = process.env.GITHUB_SHA || "local-build";

function build() {
  const header = fs.readFileSync(path.join(srcDir, "header.html"), "utf8");
  const footerTemplate = fs.readFileSync(path.join(srcDir, "footer.html"), "utf8");
  const footer = footerTemplate.replace("{{commit}}", commit);

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const files = fs
  .readdirSync(srcDir)
  .filter((file) => file.endsWith(".body.html"));

  for (const file of files) {
    const body = fs.readFileSync(path.join(srcDir, file), "utf8");
    const html = header + body + footer;

    const outName = file.replace(/\.body\.html$/, ".html");
    const outPath = path.join(publicDir, outName);

    fs.writeFileSync(outPath, html, "utf8");
    console.log(`generated: ${outName}`);
  }
}

build();