/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
var reverseString = function(s) {

    /**
        index 0 -> index n-1
        index 1 -> index (n-1) -1
        index 2 -> index (n-1)-2
        index i -> index (n-1) -i
     */

     for(let i=0;i<(s.length)/2;i++){
        let temp = ""
        temp = s[(s.length-1-i)]
        s[(s.length-1-i)]=s[i]
        s[i]=temp
     }
    
};