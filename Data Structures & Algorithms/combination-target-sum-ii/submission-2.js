class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        const results = [];
        const combination = [];
        candidates.sort((a,b) => a - b);

        function dfs(index, total){
            if(total === target){
                results.push([...combination])
                return;
            }

            if(total > target || index >= candidates.length){
                return;
            }

            combination.push(candidates[index]);

            dfs(index + 1, total + candidates[index]);

            combination.pop()

            while(candidates[index] === candidates[index + 1]) index ++;

            dfs(index + 1, total);
        }

        dfs(0,0);

        return results;
    }
}
