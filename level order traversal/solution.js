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
 * @return {number[][]}
 */
var levelOrder = function(root) {
    // Iterative

    if (!root) return []

    let ans = []
    let queue = [root]

    while(queue.length){
        let levelArr=[]
        let size = queue.length
        for(let i=0;i<size;i++){
            let currNode = queue.shift();
           
                 levelArr.push(currNode.val)
                currNode.left && queue.push(currNode.left)
                currNode.right && queue.push(currNode.right)
               
        }
        ans.push(levelArr)
    }

    return ans

};