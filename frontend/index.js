var users=[
    {
        "name":"john doe",
        "gender":"male",
        "image":"john.png"
    },
    {
        "name":"jane doe",
        "gender":"female",
        "image":"jane.png" 
    }
];


var curId=0;
function toggleUser(){
    curId=1-curId
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    var userImage=document.getElementById("user-image");


    userName.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;
    userImage.src=users[curId].image;

}
