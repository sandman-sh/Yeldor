const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contract with account:", deployer.address);

  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", hre.ethers.formatEther(balance), "STT");

  // We set the initial agent executor to the deployer's address
  const YeldorVault = await hre.ethers.getContractFactory("YeldorVault");
  console.log("Deploying YeldorVault...");
  const vault = await YeldorVault.deploy(deployer.address);

  await vault.waitForDeployment();

  const vaultAddress = await vault.getAddress();
  console.log("YeldorVault deployed successfully to:", vaultAddress);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
