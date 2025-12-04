function fun1(fun2){
    console.log("Fun1");
    fun2();
};
function fun2(){
    console.log("Fun2");
};
function fun3(){
    console.log("Fun3");
    fun2();
}
fun1(fun2);
fun3();

console.log("Tessting");



// function getUserDetails(userId, getSubDetails){
//     console.log("getting Sudject details with userId: ", userId);
//     getSubDetails({userRoll: "678"});
// };
// function getSubDetails(userRoll, getMarksDetails){
//     console.log("Getting Marks with userRoll: ", userRoll);
//     getMarksDetails({subId: "Eng-1"});
// };
// function getMarksDetails(subId){
//     console.log("Getting Marks with subid: ", subId);
// }
// getUserDetails("123", function(userRoll){
//     getSubDetails(userRoll, function(subId){
//         getMarksDetails(subId);
//     })
// });

