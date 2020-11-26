require('dotenv').config();
const BigNumber = require('bignumber.js');

const { accounts, contract, web3 } = require('@openzeppelin/test-environment');

require('chai').should();

const { expectEvent, singletons, constants } = require('@openzeppelin/test-helpers');
const { ZERO_ADDRESS } = constants;

const TokenContract = contract.fromArtifact(process.env.ERC777_TOKEN_NAME);

const initialSupply = new BigNumber(process.env.ERC777_INITIAL_SUPPLY).multipliedBy(10 ** 18);

describe(process.env.ERC777_TOKEN_NAME, function () {
  const [registryFunder, creator, operator] = accounts;

  beforeEach(async function () {
    this.erc1820 = await singletons.ERC1820Registry(registryFunder);
    this.token = await TokenContract.new(initialSupply, [], { from: creator });
  });

  it('has a name', async function () {
    (await this.token.name()).should.equal(process.env.ERC777_TOKEN_NAME);
  });

  it('has a symbol', async function () {
    (await this.token.symbol()).should.equal(process.env.ERC777_TOKEN_SYMBOL);
  });

  it('assigns the initial total supply to the creator', async function () {
    const totalSupply = await this.token.totalSupply();
    const creatorBalance = await this.token.balanceOf(creator);

    creatorBalance.should.be.bignumber.equal(totalSupply);

    await expectEvent.inConstruction(this.token, 'Transfer', {
      from: ZERO_ADDRESS,
      to: creator,
      value: totalSupply,
    });
  });

  it('allows operator burn', async function () {
    const creatorBalance = await this.token.balanceOf(creator);
    const data = web3.utils.sha3('ExioTokenData');
    const operatorData = web3.utils.sha3('ExioTokenOperatorData');

    await this.token.authorizeOperator(operator, { from: creator });
    await this.token.operatorBurn(creator, creatorBalance, data, operatorData, { from: operator });
    (await this.token.balanceOf(creator)).should.be.bignumber.equal("0");

  });
});
