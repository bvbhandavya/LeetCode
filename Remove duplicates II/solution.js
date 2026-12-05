/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    
    
     let pos=1;
     for(let i=2;i<nums.length;i++){
        if(nums[i]!=nums[pos-1]){
            pos+=1;
            nums[pos] = nums[i]
        }
     }
     return pos+1
};