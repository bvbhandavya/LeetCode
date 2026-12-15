/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    let result = []

    
    let sortedArray = nums.sort((a,b)=>a-b);
    for(let i=0;i<sortedArray.length;i++){
        if(sortedArray[i]==sortedArray[i-1])
            continue;
        let j=i+1;
        let k=sortedArray.length-1; 
        while(j<k){
            if(sortedArray[j]+sortedArray[k]+sortedArray[i]>0)
                k--;
            else if(sortedArray[j]+sortedArray[k]+sortedArray[i]<0)
                j++;
            else{
                 result.push([sortedArray[i],sortedArray[j],sortedArray[k]])
                 j++;
                 while (j < k && sortedArray[j] === sortedArray[j - 1]) j++;
            }
               
        }
    }
    return result
};