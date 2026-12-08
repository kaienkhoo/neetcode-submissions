class WordDictionary {
    constructor() {
        this.root = {
            children: {},
            isEnd: false,
        }
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let node = this.root;

        for(const char of word){
            if(!node.children[char]){
                node.children[char] = {
                    children: {},
                    isEnd: false
                };
            }

            node = node.children[char];
        }

        node.isEnd = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        function dfs(index,node){
            const char = word[index];

            if(index === word.length){
                return node.isEnd
            }

            if(char === '.'){
                for(const child of Object.values(node.children)){
                    if(dfs(index + 1, child)){
                        return true
                    }
                }

                return false;
            }else{
                if(!node.children[char]){
                    return false
                };
                
                return dfs(index + 1, node.children[char]);
            }
        }

        return dfs(0,this.root);
    }
}
