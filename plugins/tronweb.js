import TronWeb from "tronweb";
import MTR from "~/build/contracts/MTR.json";
import Megatron from "~/build/contracts/Megatron.json";
import MegatronOld from "~/build/contracts/MegatronOld.json";
import TokenPool from "~/build/contracts/TokenPool.json";
import Drum from "~/build/contracts/Drum.json";


export default (ctx, inject) => {
  const contracts = {};
  const fullNode = "https://api.trongrid.io";
  const solidityNode = "https://api.trongrid.io";
  const eventServer = "https://api.trongrid.io/";

  const tronWebT = new TronWeb(fullNode, solidityNode, eventServer);

  const tronWeb = () => {
    return window.tronWeb && window.tronWeb.ready ? window.tronWeb : tronWebT;
  };

  contracts.mtr = () => {
    return tronWeb().contract(MTR, "TQ1SbKzV7nZDm5HoMxVSMQusrCEY9Z62Ca");
  };

  contracts.tokenPool = () => {
    return tronWeb().contract(
      TokenPool.entrys,
      "TCFpi2AnZRck3mhEkmqUr1ueuYopAQL9LQ"
    );
  };

  contracts.megatronOld = () => {
    return tronWeb().contract(
      MegatronOld.entrys,
      "TDGUojut6EPc3HLNNJjYFfo8g3nA3wT6qM"
    );
  };

  contracts.megatron = () => {
    return tronWeb().contract(
      Megatron.entrys,
      "TEan1cq98bq8c1rPTsdysssw57gv7V8cfL"
    );
  };

  contracts.drum = (id) => {
    return tronWeb().contract(
      Drum.entrys,
      [
        "TY7Txkh4jRkGXebqkfFDJjziGuthPzBvde",
        // "TNGUgGutcYHWiSb5NrM4cZuhwSVkZgE2Wm",
        "TMNfFDKzVLK8CDWv1daUqTb6bvYTw1rtE4",
        "TFNqcdKz1qxkP1iiixMwv2UwmgU1gignwf",
        "TJnjMCmCkVVX44F4fp5eihYeqitxNQ16WL",
        "TS6DPiuCvYFM8FJWAUrC1MC1NpEnM9TR6o",
      ][id]
    );
  };

  ctx.$tronWeb = tronWeb;
  ctx.$contracts = contracts;

  inject("tronWeb", tronWeb);
  inject("contracts", contracts);
};
