const { Wallet } = require("ethers");

const wallet = Wallet.createRandom();

console.log("Wallet Address:", wallet.address);
console.log("Private Key:", wallet.privateKey);
