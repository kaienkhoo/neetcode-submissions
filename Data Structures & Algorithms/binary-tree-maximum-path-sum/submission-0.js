/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxPathSum(root) {
        let maxSum = -Infinity;

        function dfs(node){
            if(node === null) return null;

            const left = Math.max(0, dfs(node.left));
            const right = Math.max(0, dfs(node.right));

            maxSum = Math.max(maxSum, node.val + left + right);

            return node.val + Math.max(left, right);
        }

        dfs(root);

        return maxSum;
    }
}
