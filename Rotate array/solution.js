/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function(nums, k) {
    //triple reverse logic

    //reverse entire array
    //reverse first k-items
    //then reverse n-k items
 k = k%(nums.length);

    function reverse(arr){
        for(let i=0;i<arr.length/2;i++){
            let swap = arr[i];
            arr[i] = arr[(arr.length-1)-i]
            arr[(arr.length-1)-i]=swap
        }
        return arr;
    }

    reverse(nums)
    nums.splice(0,k,...reverse(nums.slice(0,k)))
    nums.splice(k,nums.length,...reverse(nums.slice(k,nums.length)))

    
};