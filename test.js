const arr = [15, 20, 35, 60, 30]

function indexOfSum(arr, total) {
    let idx = []
    let sum = 0

    for (let i = 0; i < arr.length; i++) {
        idx.push(i)
        sum += arr[i]

        if (sum === total) {
            return idx
        }

        if(idx.length > 3){
            idx.shift()
            sum -= arr[i-3]
            // console.log({sum});
            
        }
    }
    return idx
}

console.log(indexOfSum(arr, 125))