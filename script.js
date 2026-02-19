// const { stringToArr } = require("./utils")

function submitClick() {
    let str = document.getElementById("textArea").value;
    let arr = stringToArr(str);
    const countTable = document.getElementById("countTable");
    let data = ""
    for(let i=0; i<arr[0].length; i++){
        data += `
            <tr>
                <td>${arr[0][i]}</td>
                <td>${arr[1][i]}</td>
            </tr>
        `;
    }
    countTable.innerHTML = data

    let ans = arrayToHuffman(arr)
    const huffmanTable = document.getElementById("huffmanTable");
    data = ""
    for(let i=0; i<ans.length; i++){
        let barcode = ""
        if(ans[i].rBarcode){
            barcode = ans[i].rBarcode;
        }else if(ans[i].lBarcode){
            barcode = ans[i].lBarcode;
        }
        data += `
            <tr>
                <td>${ans[i].value}</td>
                <td>${barcode}</td>
            </tr>
        `;
    }
    huffmanTable.innerHTML = data
}

function resetClick() {
    document.getElementById("textArea").value = "";
}
