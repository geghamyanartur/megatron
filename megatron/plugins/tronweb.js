// import TronWeb from 'tronweb';
import CyberTron from '~/build/contracts/CyberTron';

// function sleep(time = 100) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve();
//     }, time);
//   });
// }

export default (ctx, inject) => {
  const contracts = {};
  const TronWeb = require('tronweb');
  const fullNode = 'https://api.trongrid.io';
  const solidityNode = 'https://api.trongrid.io';
  const eventServer = 'https://api.trongrid.io/';

  const tronWebT = new TronWeb(
    fullNode,
    solidityNode,
    eventServer
  );

  const tronWeb = () => {
    return window.tronWeb && window.tronWeb.ready ? window.tronWeb : tronWebT;
  };

  contracts.cyberTron = () => {
    return tronWeb().contract(CyberTron.abi, 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG');
  };

  inject('tronWeb', tronWeb);
  inject('contracts', contracts);
};
