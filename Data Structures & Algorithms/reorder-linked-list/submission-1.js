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
     * @return {void}
     */
    reorderList(head) {
        let slow = head;
        let fast = head;

        while(fast !== null && fast.next !== null){
            slow = slow.next;
            fast = fast.next.next;
        }

        let temp = slow.next;
        slow.next = null;

        let prev = null;
        let cur = temp;

        while(cur !== null){
            const next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }

        let list1 = head;
        let list2 = prev;

        while(list1 !== null && list2 !== null){
            let next1 = list1.next;
            let next2 = list2.next;
            list1.next = list2;
            list2.next = next1;
            list1 = next1;
            list2 = next2;
        }
    }
}
