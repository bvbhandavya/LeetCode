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
 * @return {number[]}
 */
var inorderTraversal = function(root) {
    //inorder -> Left Root Right

    let ans=[]

    function traversal(node){
        if(!node) return;

        traversal(node.left);
        ans.push(node.val)
        traversal(node.right)
    }

    traversal(root)
    return ans
};