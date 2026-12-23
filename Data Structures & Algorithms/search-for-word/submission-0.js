class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {

        function dfs(row,col, index){
            if(index === word.length) return true;

            if(
                row < 0 || row >= board.length ||
                col < 0 || col >= board[0].length ||
                board[row][col] !== word[index]
            ){ 
                return false;
            }

            const temp = board[row][col];   
            
            board[row][col] = '#';

            const found =
                dfs(row - 1, col, index + 1) ||
                dfs(row + 1, col, index + 1)||    
                dfs(row, col - 1, index + 1)||
                dfs(row, col + 1, index + 1);

            board[row][col] = temp;

            return found; 
        }

        for(let row = 0; row < board.length; row++){
            for(let col = 0; col < board[0].length; col++){
                if(board[row][col] === word[0]){
                    if(dfs(row,col,0)){
                        return true;
                    }
                }
            }
        }

        return false;
    }
}
