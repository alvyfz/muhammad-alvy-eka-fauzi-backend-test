const findGenerator = (d) => {
    const stringD = d.toString()
    let temp = d
    for (let index = 0; index < stringD.length; index++) {
        temp = temp + Number(stringD[index])
    }
    return temp
}


const final = (length) => {
    let self = [1, 3]
    let temp = []
    let allNumber = []
    for (let index = 1; index <= length; index++) {
        allNumber.push(index)
        const generator = findGenerator(index)
        temp.push(generator)
    }

    const selfNumber = allNumber.filter((v) => !temp.includes(v))

    return selfNumber.reduce((prev, curr) => prev + curr)
}


console.log(final(5000));
