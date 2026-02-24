// Custom Linked List Node
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

// Custom Doubly Linked List Implementation
// Used for: Message queue with efficient insertion/deletion
class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    // Add element at the end
    append(data) {
        const newNode = new Node(data);
        
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
        }
        
        this.length++;
        return this;
    }

    // Add element at the beginning
    prepend(data) {
        const newNode = new Node(data);
        
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
        
        this.length++;
        return this;
    }

    // Remove element by value
    remove(data) {
        if (!this.head) return null;

        let current = this.head;

        while (current) {
            if (JSON.stringify(current.data) === JSON.stringify(data)) {
                if (current.prev) {
                    current.prev.next = current.next;
                } else {
                    this.head = current.next;
                }

                if (current.next) {
                    current.next.prev = current.prev;
                } else {
                    this.tail = current.prev;
                }

                this.length--;
                return current.data;
            }
            current = current.next;
        }

        return null;
    }

    // Get element at index
    getAt(index) {
        if (index < 0 || index >= this.length) return null;

        let current = this.head;
        let count = 0;

        while (count < index) {
            current = current.next;
            count++;
        }

        return current.data;
    }

    // Get last N elements
    getLastN(n) {
        const result = [];
        let current = this.tail;
        let count = 0;

        while (current && count < n) {
            result.unshift(current.data);
            current = current.prev;
            count++;
        }

        return result;
    }

    // Convert to array
    toArray() {
        const result = [];
        let current = this.head;

        while (current) {
            result.push(current.data);
            current = current.next;
        }

        return result;
    }

    // Get size
    size() {
        return this.length;
    }

    // Clear list
    clear() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
}

module.exports = LinkedList;
