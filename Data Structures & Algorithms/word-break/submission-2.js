class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {
        const words = new Set(wordDict);
        const memo = new Map();

        function dfs(index){
            if(index === s.length) return true;

            if(memo.has(index)){
                return memo.get(index);
            }

            for(let end = index + 1; end <= s.length; end++){
                const substring = s.slice(index,end)

                if(words.has(substring) && dfs(end)){
                    memo.set(index, true);
                    return true;
                }
            }

            memo.set(index, false);
            return false
        }

        return dfs(0);
    }
}
