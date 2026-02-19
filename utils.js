let item = {
    type: "node",
    right: "",
    left: "",
    index: 0,
};

let item2 = {
    type: "item",
    value: "",
    index: 0,
};

const arr2 = [
    {
        type: "item",
        value: "A",
        index: 17,
    },
    {
        type: "item",
        value: "B",
        index: 12,
    },
    {
        type: "item",
        value: "C",
        index: 12,
    },
    {
        type: "item",
        value: "D",
        index: 27,
    },
    {
        type: "item",
        value: "E",
        index: 32,
    },
];

function getMin(arr) {
    let min = arr[0];
    let index = 0;
    for (let i = 1; i < arr.length; i++) {
        if (arr[i].index < min.index) {
            min = arr[i];
            index = i;
        }
    }
    arr.splice(index, 1);
    return min;
}

function huffman(arr, l) {
    for (let i = 0; i < l - 1; i++) {
        let left = getMin(arr);
        let right = getMin(arr);
        let item = {
            type: "node",
            right,
            left,
            index: right.index + left.index,
        };
        arr.push(item);
    }
    return arr;
}

function answer(arr) {
    const anss = [];
    //   let barcode = "";
    //   console.log(arr[0].right);
    function display(arr, barcode) {
        // debugger;
        let rBarcode
        let lBarcode
        if (arr.left.type == "node") {
            lBarcode = barcode
            lBarcode += "0";
            display(arr.left, lBarcode);
        } else {
            lBarcode = barcode
            lBarcode += "0";
            anss.push({
                value: arr.left.value,
                lBarcode,
            });
        }
        if (arr.right.type == "node") {
            rBarcode = barcode
            rBarcode += "1";
            display(arr.right, rBarcode);
        } else {
            rBarcode = barcode
            rBarcode += "1";
            anss.push({
                value: arr.right.value,
                rBarcode,
            });
        }
    }
    display(arr[0], "");
    return anss
}


// let tt = answer(huffman(arr2, arr2.length));
// console.log(tt);


function stringToArr(str){
    let ans = [[],[]]
    // debugger
    for(let i=0; i<str.length; i++){
        if(str[i] === " " || str[i] === "." || str[i] === "\n"){
            continue
        }
        if(ans[0].includes(str[i])){
            let index = ans[0].indexOf(str[i])
            ans[1][index]++
        }else{
            ans[0].push(str[i])
            ans[1].push(1)
        }
    }
    return ans
}

function arrayToHuffman(arr){
    let ans = []
    for (let i = 0; i < arr[0].length; i++) {
        ans.push({
            type: "item",
            value: arr[0][i],
            index: arr[1][i],
        })
    }
    return answer(huffman(ans, ans.length));
}


// module.exports = {
//     stringToArr,
// }