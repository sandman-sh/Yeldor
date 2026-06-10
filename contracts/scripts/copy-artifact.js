const fs = require("fs");
const path = require("path");

function main() {
  const artifactPath = path.join(
    __dirname,
    "../artifacts/contracts/YeldorVault.sol/YeldorVault.json"
  );

  if (!fs.existsSync(artifactPath)) {
    console.error("Artifact file not found. Please compile the contracts first using 'npm run compile'.");
    process.exit(1);
  }

  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  
  const destDir = path.join(__dirname, "../../frontend/src/contracts");
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const tsContent = `// Automatically generated from Hardhat artifact
export const YELDOR_VAULT_ABI = ${JSON.stringify(artifact.abi, null, 2)} as const;

export const YELDOR_VAULT_BYTECODE = "${artifact.bytecode}";
`;

  fs.writeFileSync(path.join(destDir, "YeldorVault.ts"), tsContent);
  console.log("Artifact ABI and Bytecode successfully copied to frontend/src/contracts/YeldorVault.ts");
}

main();
