import IpfsHttpClient from 'ipfs-http-client';

export default (ctx, inject) => {

  const ipfs = IpfsHttpClient({
    host: 'ipfs.infura.io',
    port: 5001,
    protocol: 'https',
  });

  ctx.$ipfs = ipfs;
  inject('ipfs', ipfs);
};
