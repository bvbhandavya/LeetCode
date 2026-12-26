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
 * @return {number}
 */
var maxDepth = function(root) {
    //top down approach

    let maxDepth = 0;
    function traversal(node,depth){
        if(!node) return;

        maxDepth = Math.max(depth, maxDepth);

        traversal(node.left, depth+1)
        traversal(node.right, depth+1)
    }

    traversal(root,1)

    return maxDepth;
};