/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    //assume first item is the longest prefix
    let longestPrefix = strs[0]
    let subStringCount = strs[0].length;

    for(i=1;i<strs.length;i++){
        let adjacentStringCount = 0;
        for(j=0;j<strs[i].length;j++){
           
            if(strs[i][j]==longestPrefix[j]){
                        adjacentStringCount++;
                        
          }
          else{
            break;
          }
        }
        if(subStringCount>adjacentStringCount){
            subStringCount = adjacentStringCount    
        }
    }
    return strs[0].slice(0,subStringCount)
     
};