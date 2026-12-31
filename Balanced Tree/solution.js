/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isBalanced = function(root) {
    let ans = true;

    function traverse(node){
        if(!node)
            return 0;

        let leftMax = traverse(node.left)
        let rightMax = traverse(node.right)

       
        if(Math.abs(leftMax-rightMax)>1)
            ans= false && ans 

        return 1+Math.max(leftMax,rightMax)
    }

    traverse(root)
    return ans;
};