const { GENESIS_BLOCK, MINE_RATE } = require('./config');
const { cryptoHash } = require('./crypto-hash');
const hexToBinary = require('hex-to-binary');

class Block {
    constructor({ timestamp, prevHash, data, hash, nonce, difficulty }) {
        this.timestamp = timestamp;
        this.prevHash = prevHash;
        this.data = data;
        this.hash = hash;
        this.nonce = nonce;
        this.difficulty = difficulty;
    }

    static genesis() {
        return new this(GENESIS_BLOCK);
    }

    static mineBlock({ prevBlock, data }) {
        let hash, timestamp;
        const prevHash = prevBlock.hash;
        let { difficulty } = prevBlock;
        let nonce = 0;
        do {
            nonce++;
            timestamp = Date.now();
            difficulty = Block.adjustDifficulty({
                originalBlock : prevBlock,
                timestamp : timestamp
            });
            hash = cryptoHash(timestamp, prevHash, data, nonce, difficulty)
        } while (hexToBinary(hash).substring(0, difficulty) !== '0'.repeat(difficulty));

        // const timestamp = Date.now();
        return new Block({
            timestamp, prevHash, data, hash, nonce, difficulty
        });
    }

    static adjustDifficulty({ originalBlock, timestamp }) {
        const { difficulty } = originalBlock;
        const differ = timestamp - originalBlock.timestamp;

        if(difficulty < 1)  return 1;
        if (differ < MINE_RATE) return difficulty + 1;
        return difficulty - 1;
    }
}

const genesisBlock = Block.genesis();
// console.log(genesisBlock);

const block1 = Block.mineBlock({
    prevBlock: genesisBlock,
    data: 'Block 1'
});

// console.log(block1)

const block2 = Block.mineBlock({
    prevBlock: block1,
    data: 'Block 2'
});

// console.log('\nBlockchain is:\n');

// console.log(genesisBlock,'\n');
// console.log(block1,'\n');
// console.log(block2);

module.exports = Block;