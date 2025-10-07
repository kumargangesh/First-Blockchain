// this is the Genesis Block creation file

const {cryptoHash} = require('./crypto-hash');

const INITIAL_DIFFICULTY = 2;
const MINE_RATE = 1000;

const GENESIS_BLOCK = {
    timestamp : Date.now(),
    prevHash : '0x000',
    hash : cryptoHash(Date.now(), '0x000', 'Genesis Block'),
    data : 'Genesis Block',
    nonce : 0,
    difficulty : INITIAL_DIFFICULTY
}

module.exports = {GENESIS_BLOCK, MINE_RATE};