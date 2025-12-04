// const myPromise = new Promise((resolve,reject)=>{
//     if(true){
//         resolve("Success call");
//     }
//     else{
//         reject("api failed");
//     }
// })
// myPromise.then((result)=>console.log(result))
//          .catch((error)=>console.log(error));


function getUserDetails(id){
    return new Promise((resolve,reject)=>{
        console.log("fun1 called");
        resolve({rollnumber:"456"});//API CALL
    })
}
function getUserSubjects(userRoll){
    return new Promise((resolve,reject)=>{
        console.log("fun2 called");
        resolve({userSubId:'en-1'});//API CALL
    })
}
function getUserMarks(userSubId){
    return new Promise((resolve,reject)=>{
        console.log("fun3 called");
        resolve("getting user marks with subid",userSubId);//API CALL
    })
}
getUserDetails("123").then((result)=>{
    return getUserSubjects(result.rollnumber)
}).then((result)=>{
    return getUserMarks(result.userSubId)
}).then((result)=>console.log(result))
  .catch((error)=>console.log(error))