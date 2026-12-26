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
var preorderTraversal = function(root) {
    let ans = []

    function traversal(currNode){
        if(!currNode)
            return

        ans.push(currNode.val)
        traversal(currNode.left)
        traversal(currNode.right)
    }

    traversal(root)
    return ans
};