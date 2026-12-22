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
        const heap = new MinPriorityQueue(node => node.val)
        const dummy = new ListNode(0);
        let cur = dummy;


        for(const node of lists){
            if(node !== null){
                heap.enqueue(node);
            }
        }

        while(heap.size() > 0){
            const node = heap.dequeue();

            cur.next = node;

            if(node.next !== null){
                heap.enqueue(node.next);
            }

            cur = cur.next;
        }


        return dummy.next;
    }
}
