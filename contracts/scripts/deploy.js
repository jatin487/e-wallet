const hre = require("hardhat");

async function main() {
  const SafeContract = await hre.ethers.getContractFactory("SafeContract");
  const safeContract = await SafeContract.deploy();

  await safeContract.waitForDeployment();

  console.log("SafeContract deployed to:", await safeContract.getAddress());

  const MaliciousContract = await hre.ethers.getContractFactory("MaliciousContract");
  const maliciousContract = await MaliciousContract.deploy();

  await maliciousContract.waitForDeployment();

  console.log("MaliciousContract deployed to:", await maliciousContract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
