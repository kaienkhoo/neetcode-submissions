/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let length = 0;
        let cur = head;
        
        while(cur !== null){
            cur = cur.next;
            length++;
        }

        const targetPos = length - n;

        if(targetPos === 0){
            return head.next;
        }

        let counter = 0;
        let prev = head;

        while(prev !== null && counter !== targetPos - 1){
            prev = prev.next;
            counter++;
        }

        prev.next = prev.next.next;

        return head;
    }
}
