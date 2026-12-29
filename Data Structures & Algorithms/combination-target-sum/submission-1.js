class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        const result = [];
        const combinations = [];

        function dfs(index, total){
            if(total === target){
                result.push([...combinations]);
                return;
            }

            if(total > target || index >= nums.length){
                return;
            }

            combinations.push(nums[index]);

            dfs(index, total + nums[index]);

            combinations.pop();

            dfs(index + 1, total);
        }

        dfs(0,0);

        return result;
    }
}
