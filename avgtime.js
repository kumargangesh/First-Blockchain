const Blockchain = require('./blockchain');

const blockchain = new Blockchain();

let prevTimeStamp, nextTimeStamp, nextBlock, timeDiff, averageTime;

const times = [];

for(let g=0;g<100;g++){
    prevTimeStamp = blockchain.chain[blockchain.chain.length-1].timestamp;
    blockchain.addBlock({data : `Block ${g+1}`});
    nextBlock = blockchain.chain[blockchain.chain.length-1];
    nextTimeStamp = nextBlock.timestamp;

    timeDiff = nextTimeStamp - prevTimeStamp;
    times.push(timeDiff);

    averageTime = times.reduce((total, num) => total+num) / times.length;

    // console.log(timeDiff, nextBlock.difficulty, averageTime);
    console.log(`timeDiff : ${timeDiff}, Difficulty : ${nextBlock.difficulty}, averageTime : ${averageTime}, BlockData : ${nextBlock.data}`);
}