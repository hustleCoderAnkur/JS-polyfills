Array.prototype.polyPush = function (num) {
    this[this.length] = num
    return this.length
}

Array.prototype.polyPop = function () {
    const last = this[this.length - 1];
    this.length = this.length - 1;
    return last;
}

Array.prototype.polyShift = function () {
    const zero = this[0]
    for (let i = 1; i < this.length; i++) {
        this[i - 1] = this[i]
    }
    this.length = this.length - 1
    return zero
}

Array.prototype.polyUnshift = function (num) {
    this.length = this.length + 1

    for (let i = this.length - 1; i > 0; i--) {
        this[i] = this[i - 1]
    }
    return this[0] = num
}

Array.prototype.polySplice = function (i1, i2) {
    let remove = []

    for (let i = 0; i < i2; i++) {
        remove[i] = this[i1 + i]
    }

    for (let i = i1; i < this.length - i2; i++) {
        this[i] = this[i + i2]
    }

    this.length -= i2
    return remove
}

Array.prototype.polyConcat = function (arr) {
    let res = []

    for (let i = 0; i < this.length; i++) {
        res[i] = this[i]
    }

    for (let i = 0; i < arr.length; i++) {
        res[res.length] = arr[i]
    }

    return res
}

Array.prototype.polySlice = function (i1, i2) {
    let res = []

    for (let i = 0; i < i2 - 1; i++) {
        res[i] = this[i1 + i]
    }

    return res
}

Array.prototype.polyFlat = function () {
    let res = []

    function flat(arr) {
        for (let i = 0; i < arr.length; i++) {

            if (Array.isArray(arr[i])) {
                flat(arr[i])
            } else {
                res[res.length] = arr[i]
            }
        }
    }

    flat(this)
    return res
}

Array.prototype.polyIndexOf = function (num) {
    for (let i = 0; i < this.length; i++) {
        if (this[i] === num) {
            return i
        }
    }
}

Array.prototype.polyIncludes = function (num) {
    for (let i = 0; i < this.length; i++) {
        if (this[i] === num) {
            return true
        }
    }
}

Array.prototype.polyFind = function (cond) {
    for (let i = 0; i < this.length; i++) {
        if (cond(this[i], i, this)) {
            return this[i]
        }
    }
    return undefined
}

Array.prototype.polyForEach = function (cond) {
    for (let i = 0; i < this.length; i++) {
        cond(this[i], i, this)
    }
}

Array.prototype.polyMap = function (cond) {
    let result = []
    for (let i = 0; i < this.length; i++) {
        result[i] = cond(this[i], i, this)
    }
    return result
}

Array.prototype.polyfilter = function (cond) {
    let result = []
    for (let i = 0; i < this.length; i++) {
        if (cond(this[i], i, this)) {
            result[result.length] = this[i]
        } 
    }
    return result
}

Array.prototype.polySort = function (cond) {
    for (let i = 0; i < this.length - 1; i++) {
        for (let j = 0; j < this.length - 1 - i; j++) {
            if (cond(this[j], this[j + 1]) > 0) {
                let temp = this[j];
                this[j] = this[j + 1];
                this[j + 1] = temp;
            }
        }
    }
    return this;
};

Array.prototype.polyReduce = function (callback, initial) {
    let main = initial

    for (let i = 0; i < this.length; i++) {
        main = callback(main, this[i]);
    }

    return main
}