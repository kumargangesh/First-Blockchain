const Block = require('./block');
const { cryptoHash } = require('./crypto-hash');

class Blockchain{
    constructor(){
        this.chain= [Block.genesis()]
    }

    addBlock({data}){
        const newBlock = Block.mineBlock({
            prevBlock : this.chain[this.chain.length-1],
            data : data
        });

        this.chain.push(newBlock);
    }

    static isChainValid(chain){
        if(JSON.stringify(chain[0]) !== JSON.stringify(Block.genesis())){
            console.log("false in Genesis");
            return false;
        }
        for(let g=1;g<chain.length;g++){
            const {timestamp, prevHash, hash, data, nonce, difficulty} = chain[g];
            const realLastHash = chain[g-1].hash;

            if(realLastHash !== prevHash){
                console.log("false in previous Hash");
                return false;
            }

            const validatedHash = cryptoHash(timestamp, prevHash, data, nonce, difficulty);
            if(hash !== validatedHash){
                console.log("false in current Hash");
                return false;
            }
        }
        return true;
    }

    replaceChain(chain){
        if(this.chain.length > chain.length){
            console.error("incoming chain length is smaller than existing");
            return this.chain;
        }if(!Blockchain.isChainValid(chain.chain)){
            console.error("incoming chain invalid");
            return this.chain;
        }
        this.chain = chain;
        return this.chain;
    }
}

const bc1 = new Blockchain();
bc1.addBlock({ data : "Block1" });
bc1.addBlock({ data : "Block2" });
bc1.addBlock({ data : "Block3" });

console.log(bc1);


console.log('Blockchain1 validity: ',Blockchain.isChainValid(bc1.chain));

const bc2 = new Blockchain();
bc2.addBlock({ data : "Khushi" });
bc2.addBlock({ data : "Gangesh" });

console.log(bc2);

console.log('Blockchain1 validity: ',Blockchain.isChainValid(bc2.chain));

// console.log('\nBlockchain after replacement: ',bc1.replaceChain(bc2));

module.exports = Blockchain;

