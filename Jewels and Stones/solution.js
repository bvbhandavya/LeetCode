/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function(jewels, stones) {
    let hashMap = {}
    let count=0;
    for(let i=0;i<jewels.length;i++){
        hashMap[jewels[i]]=true;
    }

    for(let i=0;i<stones.length;i++){
        if(hashMap[stones[i]])
            count++;
    }

    return count;
};