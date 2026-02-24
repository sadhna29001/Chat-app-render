// Custom Stack Implementation
// Used for: Undo/Redo functionality, Message history navigation
class Stack {
    constructor() {
        this.items = [];
        this.top = -1;
    }

    // Push element to stack
    push(element) {
        this.top++;
        this.items[this.top] = element;
        return this.items.length;
    }

    // Pop element from stack
    pop() {
        if (this.isEmpty()) {
            return null;
        }
        const item = this.items[this.top];
        this.items.length = this.top;
        this.top--;
        return item;
    }

    // Peek at top element
    peek() {
        if (this.isEmpty()) {
            return null;
        }
        return this.items[this.top];
    }

    // Check if stack is empty
    isEmpty() {
        return this.top === -1;
    }

    // Get stack size
    size() {
        return this.top + 1;
    }

    // Clear stack
    clear() {
        this.items = [];
        this.top = -1;
    }

    // Get all items
    getAll() {
        return this.items.slice(0, this.top + 1);
    }
}

module.exports = Stack;
