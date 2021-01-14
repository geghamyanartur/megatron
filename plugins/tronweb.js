// import TronWeb from 'tronweb';
import MTR from '~/build/contracts/MTR.json';
import Megatron from '~/build/contracts/Megatron.json';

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

  contracts.mtr = () => {
    return tronWeb().contract(MTR, 'TQ1SbKzV7nZDm5HoMxVSMQusrCEY9Z62Ca');
  };

  contracts.megatron = () => {
    return tronWeb().contract(Megatron.entrys, 'TLiiQURn6oUQJWn1F1dbLtE8khJEir49fi');
  };

  ctx.$tronWeb = tronWeb;
  ctx.$contracts = contracts;

  inject('tronWeb', tronWeb);
  inject('contracts', contracts);
};
