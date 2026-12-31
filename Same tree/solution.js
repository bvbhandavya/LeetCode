/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
var isSameTree = function(p, q) {
    function same(pNode, qNode){
        if(!pNode && !qNode) return true
        if(!pNode || !qNode)
            return false

        let left =  same(pNode.left,qNode.left) 
        let right = same(pNode.right,qNode.right)
       return pNode.val===qNode.val && left && right        
    }

    return same(p,q)
    
};