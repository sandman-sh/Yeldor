const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");

const wallet = ethers.Wallet.createRandom();
console.log("Generated Deployer Wallet Address:", wallet.address);
console.log("Private Key:", wallet.privateKey);

const envPath = path.join(__dirname, "../.env");
if (!fs.existsSync(envPath)) {
  const envContent = `PRIVATE_KEY=${wallet.privateKey}\n`;
  fs.writeFileSync(envPath, envContent);
  console.log(".env file created with the private key!");
} else {
  console.log(".env file already exists. Skipping creation.");
}
