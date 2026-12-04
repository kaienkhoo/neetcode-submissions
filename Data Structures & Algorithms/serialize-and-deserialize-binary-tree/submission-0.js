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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root) {
        const values = [];

        function dfs(node){
            if(node === null){
                values.push("N");
                return;
            }

            values.push(node.val);

            dfs(node.left);
            dfs(node.right);
        }

        dfs(root);

        return values.join(",");
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data) {
        const values = data.split(",");

        let index = 0;

        function build(){
            const val = values[index++];

            if(val === "N"){
                return null;
            }

            const node = new TreeNode(Number(val));

            node.left = build();
            node.right = build();

            return node
        }

        return build();
    }
    
}

