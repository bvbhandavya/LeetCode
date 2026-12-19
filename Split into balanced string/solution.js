/**
 * @param {string} s
 * @return {number}
 */
var balancedStringSplit = function(s) {
    //Left add 1, Right delete 1
    let LRCount=0;
    let balanceCount=0;

    for(let i=0;i<s.length;i++){
        switch(s[i]){
            case 'L' : LRCount++;
                        break;
            default : LRCount--;
                        break;
        }

        if(i>0 && LRCount==0)
            balanceCount++;
    }

    return balanceCount;
};