/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    let cleanString = s.replaceAll(/[^a-zA-Z0-9]/g,"").toLowerCase()
    for(let i=0;i<(cleanString.length)/2;i++){
        if(cleanString[i]!==cleanString[(cleanString.length-1)-i])
            return false
    }
    return true;
};