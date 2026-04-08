
function submit(){
    let a= document.getElementById('user_name').value
    let b=document.getElementById('password').value
    if (localStorage.getItem('username')==a && localStorage.getItem('password')==b){
        window.open("./home.html",'_blank')
    }
    else{
        alert("Please check the details")
    }
}
