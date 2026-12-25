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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        const minheap = new MinPriorityQueue(node => node.val);
        const dummy = new ListNode(0);
        let cur = dummy;

        for(const node of lists){
            if(node !== null){
                minheap.enqueue(node);
            }
        }

        while(minheap.size() > 0){
            const node = minheap.dequeue();

            cur.next = node;

            if(node.next !== null){
                minheap.enqueue(node.next)
            }

            cur = cur.next
        }

        return dummy.next;
    }
}
