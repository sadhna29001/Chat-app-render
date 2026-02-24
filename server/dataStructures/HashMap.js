// Custom HashMap Implementation
// Used for: User sessions, message lookup, user profiles
class HashMap {
    constructor(size = 53) {
        this.keyMap = new Array(size);
        this.size = 0;
    }

    // Hash function
    _hash(key) {
        let total = 0;
        const PRIME = 31;
        for (let i = 0; i < Math.min(key.length, 100); i++) {
            let char = key[i];
            let value = char.charCodeAt(0) - 96;
            total = (total * PRIME + value) % this.keyMap.length;
        }
        return total;
    }

    // Set key-value pair
    set(key, value) {
        const index = this._hash(key.toString());
        
        if (!this.keyMap[index]) {
            this.keyMap[index] = [];
        }

        // Check if key exists and update
        for (let i = 0; i < this.keyMap[index].length; i++) {
            if (this.keyMap[index][i][0] === key) {
                this.keyMap[index][i][1] = value;
                return;
            }
        }

        // Add new key-value pair
        this.keyMap[index].push([key, value]);
        this.size++;
    }

    // Get value by key
    get(key) {
        const index = this._hash(key.toString());
        
        if (this.keyMap[index]) {
            for (let i = 0; i < this.keyMap[index].length; i++) {
                if (this.keyMap[index][i][0] === key) {
                    return this.keyMap[index][i][1];
                }
            }
        }
        return undefined;
    }

    // Check if key exists
    has(key) {
        return this.get(key) !== undefined;
    }

    // Delete key-value pair
    delete(key) {
        const index = this._hash(key.toString());
        
        if (this.keyMap[index]) {
            for (let i = 0; i < this.keyMap[index].length; i++) {
                if (this.keyMap[index][i][0] === key) {
                    this.keyMap[index].splice(i, 1);
                    this.size--;
                    return true;
                }
            }
        }
        return false;
    }

    // Get all keys
    keys() {
        const keysArr = [];
        for (let i = 0; i < this.keyMap.length; i++) {
            if (this.keyMap[i]) {
                for (let j = 0; j < this.keyMap[i].length; j++) {
                    keysArr.push(this.keyMap[i][j][0]);
                }
            }
        }
        return keysArr;
    }

    // Get all values
    values() {
        const valuesArr = [];
        for (let i = 0; i < this.keyMap.length; i++) {
            if (this.keyMap[i]) {
                for (let j = 0; j < this.keyMap[i].length; j++) {
                    valuesArr.push(this.keyMap[i][j][1]);
                }
            }
        }
        return valuesArr;
    }

    // Get all entries
    entries() {
        const entriesArr = [];
        for (let i = 0; i < this.keyMap.length; i++) {
            if (this.keyMap[i]) {
                for (let j = 0; j < this.keyMap[i].length; j++) {
                    entriesArr.push({
                        key: this.keyMap[i][j][0],
                        value: this.keyMap[i][j][1]
                    });
                }
            }
        }
        return entriesArr;
    }

    // Clear all entries
    clear() {
        this.keyMap = new Array(this.keyMap.length);
        this.size = 0;
    }

    // Get size
    getSize() {
        return this.size;
    }
}

module.exports = HashMap;
