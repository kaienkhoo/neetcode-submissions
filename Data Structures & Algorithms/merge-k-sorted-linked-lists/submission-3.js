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
        const minHeap = new MinPriorityQueue(node => node.val);
        const dummy = new ListNode(0);
        let cur = dummy

        for(const node of lists){
            if(node !== null){
                minHeap.enqueue(node)
            }
        }

        while(minHeap.size() > 0){
            const node = minHeap.dequeue();

            if(node.next !== null){
                minHeap.enqueue(node.next);
            }

            cur.next = node;
            cur = cur.next;
        }

        return dummy.next;
    }
}
