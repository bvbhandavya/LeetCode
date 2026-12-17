/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function(haystack, needle) {
    for(let i=0;i<=haystack.length-needle.length;i++){
        let count=0;
        for(let j=0;j<needle.length;j++){
            if(haystack[i+j]==needle[j])
                count++;
        }
        if(count===needle.length)
            return i
    }
    return -1
};