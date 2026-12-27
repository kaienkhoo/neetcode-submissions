class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        const result = [];
        const combinations = [];
        candidates.sort((a,b) => a - b)

        function dfs(index,total){
            if(total === target){
                result.push([...combinations]);
                return;
            }

            if(total > target || index >= candidates.length){
                return;
            }

            combinations.push(candidates[index]);

            dfs(index + 1, total + candidates[index]);

            combinations.pop();

            while(
                index + 1 < candidates.length &&
                candidates[index] === candidates[index + 1]
            ){
                index ++;
            } 

            dfs(index + 1, total)
            
        }

        dfs(0,0);
        
        return result;
    }
}
