class Solution {
    /**
     * @param {number[][]} image
     * @param {number} sr
     * @param {number} sc
     * @param {number} color
     * @return {number[][]}
     */
    floodFill(image, sr, sc, color) {
        const originalColor = image[sr][sc];

        if(originalColor === color){
            return image;
        }

        function dfs(r,c){
            if(
                r >= image.length ||
                r < 0 ||
                c >= image[0].length ||
                c < 0 ||
                image[r][c] !== originalColor
            ){
                return;
            }

            image[r][c] = color

            dfs(r + 1, c);
            dfs(r - 1, c);
            dfs(r, c + 1);
            dfs(r, c - 1);
        }

        dfs(sr,sc);

        return image;
    }
}
