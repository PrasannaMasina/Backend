function getUserDetails(id){
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
            resolve({userRoll : "678"});
        })
    })
}

const myfun = async() =>{
    console.log("123");
    const result = await getUserDetails("123");
    console.log(result);
    console.log("456");
}