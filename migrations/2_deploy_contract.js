require('dotenv').config();
const BigNumber = require('bignumber.js');

const SWTBKToken = artifacts.require(`${process.env.ERC777_CONTRACT_NAME}`);

require('@openzeppelin/test-helpers/configure')({
  provider: web3.currentProvider,
  environment: 'truffle',
});

const { singletons } = require('@openzeppelin/test-helpers');

module.exports = async function (deployer, network, accounts) {
  if (network === 'development') {
    await singletons.ERC1820Registry(accounts[0]);
  }
  const initialSupply = new BigNumber(process.env.ERC777_INITIAL_SUPPLY).multipliedBy(10 ** 18);
  await deployer.deploy(
    SWTBKToken,
    process.env.ERC777_TOKEN_NAME,
    process.env.ERC777_TOKEN_SYMBOL,
    initialSupply,
    []
  );
};
