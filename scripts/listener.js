require('dotenv').config();
const Web3 = require('web3');
// const InputDataDecoder = require('ethereum-input-data-decoder');
const Contract = require('../build/abis/CoinFlip.json');

// const decoder = new InputDataDecoder(Contract.abi);


const CONFIGS = {
  50: 'ws://localhost:8545',
  3: `wss://ropsten.infura.io/ws/v3/${process.env.INFURA_KEY}`,
  1: `wss://mainnet.infura.io/ws/v3/${process.env.INFURA_KEY}`,
};

async function checkOldGames(contract, web3) {

  // const totalGamesCount = await contract.methods.totalGamesCount().call();

  // for (let index = 0; index <= totalGamesCount; index++) {
  //   const gameSeed = await contract.methods.listGames(index).call();
  //   const game = await contract.methods.games(gameSeed).call();

  // }
  // console.log(totalGamesCount);
  // web3.eth
  //   .subscribe('pendingTransactions')
  //   .on('data', function (transactionHash) {
  //     web3.eth.getTransaction(transactionHash).then(function (transaction) {
  //       console.log(transaction.to, contract.options.address);
  //       if (transaction.to === contract.options.address) {
  //         console.log(transaction.input);
  //         console.log(web3.utils.toAscii(transaction.input).toString());
  //       }
  //     });
  //   });
}

async function listenForNetwork(netId) {
  const network = Contract.networks[netId];

  const web3 = new Web3(new Web3.providers.WebsocketProvider(CONFIGS[netId]));
  const account = web3.eth.accounts.privateKeyToAccount(
    process.env.CROUPIER_PRIVATE_KEY
  );

  const gasPrice = web3.eth.gasPrice || 2;
  const gasLimit = 3000000;

  const contract = new web3.eth.Contract(Contract.abi, network.address);
  console.log(contract.options.address);


  // await checkOldGames(contract, web3);

  contract.events
    .GameCreated({
      fromBlock: await web3.eth.getBlockNumber(),
    }, (err) => console.error(err))
    .on('data', function (event) {
      console.log(event);

      const v = event.returnValues.seed;
      const signed = account.sign(v);

      contract.methods
        .confirm(v, signed.v, signed.r, signed.s)
        .send({
          from: account.address,
          gasPrice: web3.utils.toHex(gasPrice * 1e9),
          gasLimit: web3.utils.toHex(gasLimit),
        })
        .then(console.log);
    })
    .on('connect', console.error)
    .on('error', console.error);
}

function start() {
  for (const netId in Contract.networks) {
    listenForNetwork(netId);
  }
}

start();
