/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function(nums) {
    let maxSum=0;
    let sum=0;
    for(let i=0;i<nums.length;i++){
        if(nums[i]==1){
            sum++;
        }
        else{
            maxSum = sum>maxSum?sum:maxSum
            sum=0
        }
    }
    maxSum = sum>maxSum?sum:maxSum
    return maxSum;
};