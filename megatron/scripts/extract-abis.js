const fs = require('fs');
const path = require('path');
const glob = require('glob');

glob(path.resolve(__dirname, '../build/contracts/*.json'), {}, function (er, files) {
  if (er) {
    console.error(er);
  }
  for (const file of files) {
    const { contractName, abi, networks } = require(path.resolve(
      __dirname,
      file
    ));

    const contract = { contractName, abi, networks };

    fs.writeFileSync(
      path.resolve(__dirname, '../build/abis', contractName + '.json'),
      JSON.stringify(contract, null, 2)
    );
  }
});
