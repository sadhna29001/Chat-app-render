// Custom HashSet Implementation
// Used for: Active users, unique message IDs, online status tracking
class HashSet {
    constructor(size = 53) {
        this.keyMap = new Array(size);
        this.size = 0;
    }

    // Hash function
    _hash(key) {
        let total = 0;
        const PRIME = 31;
        const keyStr = key.toString();
        for (let i = 0; i < Math.min(keyStr.length, 100); i++) {
            let char = keyStr[i];
            let value = char.charCodeAt(0) - 96;
            total = (total * PRIME + value) % this.keyMap.length;
        }
        return total;
    }

    // Add element to set
    add(key) {
        const index = this._hash(key);
        
        if (!this.keyMap[index]) {
            this.keyMap[index] = [];
        }

        // Check if element already exists
        for (let i = 0; i < this.keyMap[index].length; i++) {
            if (this.keyMap[index][i] === key) {
                return false; // Already exists
            }
        }

        // Add new element
        this.keyMap[index].push(key);
        this.size++;
        return true;
    }

    // Check if element exists
    has(key) {
        const index = this._hash(key);
        
        if (this.keyMap[index]) {
            for (let i = 0; i < this.keyMap[index].length; i++) {
                if (this.keyMap[index][i] === key) {
                    return true;
                }
            }
        }
        return false;
    }

    // Delete element from set
    delete(key) {
        const index = this._hash(key);
        
        if (this.keyMap[index]) {
            for (let i = 0; i < this.keyMap[index].length; i++) {
                if (this.keyMap[index][i] === key) {
                    this.keyMap[index].splice(i, 1);
                    this.size--;
                    return true;
                }
            }
        }
        return false;
    }

    // Get all elements
    values() {
        const valuesArr = [];
        for (let i = 0; i < this.keyMap.length; i++) {
            if (this.keyMap[i]) {
                for (let j = 0; j < this.keyMap[i].length; j++) {
                    valuesArr.push(this.keyMap[i][j]);
                }
            }
        }
        return valuesArr;
    }

    // Clear all elements
    clear() {
        this.keyMap = new Array(this.keyMap.length);
        this.size = 0;
    }

    // Get size
    getSize() {
        return this.size;
    }

    // Convert to array
    toArray() {
        return this.values();
    }
}

module.exports = HashSet;
