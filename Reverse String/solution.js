/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function(s) {
    /**
    trim the string to remove leading and trailing space
    
    convert string to array
    iterate from last -> Append it to a variable
    remove blank spaces while appending from original string and add it while appending.

    Remove the trailing blank
     */

     if(s!=""){
        s = s.toLowerCase().trim();
        let reversedString = ""
        let stringArray = s.split(" ")
        for(let i=stringArray.length-1;i>=0;i--){
            if(stringArray[i]=="")
                continue;
            reversedString+=(stringArray[i]+" ")
        }
        return reversedString.trim()
     }
     return ""

    
};