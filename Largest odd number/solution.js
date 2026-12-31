/**
 * @param {string} num
 * @return {string}
 */
var largestOddNumber = function(num) {
    /**
         - Else iterate from last, the moment we encounter odd number, exit the loop
          - Elements from 0 to that index forms largest odd number
     */

     let index = -1;
     let largestNumber=""
     for(let i=num.length-1;i>=0;i--){
        if(parseInt(num[i])%2==1){
            index=i;
            break;
        }
     }

     if(index>-1){
        for(let i=0;i<=index;i++){
            largestNumber+=num[i]
        }
     }

    return largestNumber
     
};