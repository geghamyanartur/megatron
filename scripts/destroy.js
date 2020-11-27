require('dotenv').config();
const Web3 = require('web3');
const Contract = require('../build/abis/Coinflip.json');

const CONFIGS = {
  50: 'ws://localhost:8545',
  3: `wss://ropsten.infura.io/ws/v3/${process.env.INFURA_KEY}`,
  1: `wss://mainnet.infura.io/ws/v3/${process.env.INFURA_KEY}`,
};

function listenForNetwork(netId) {
  const network = Contract.networks[netId];

  const web3 = new Web3(new Web3.providers.WebsocketProvider(CONFIGS[netId]));
  const account = web3.eth.accounts.privateKeyToAccount(
    process.env.OWNER_PRIVATE_KEY
  );
  const gasPrice = 50; // web3.eth.gasPrice || 2;
  const gasLimit = 30000000;

  const contract = new web3.eth.Contract(Contract.abi, network.address);

  const payload = contract.methods.destroyContract().encodeABI();
  const transactionObject = {
    from: account.address,
    to: contract.options.address,
    gas: gasLimit,
    gasPrice,
    data: payload,
  };
  web3.eth.accounts.signTransaction(
    transactionObject,
    process.env.OWNER_PRIVATE_KEY,
    (err, signed) => {
      if (err) console.error(err);

      web3.eth.sendSignedTransaction(signed.rawTransaction).then((transactionHash) => {
        console.log(transactionHash);
      });
    }
  );
}

function start() {
  for (const netId in {3: 3}) {
    listenForNetwork(netId);
  }
}

start();
