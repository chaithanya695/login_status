// window.location.href="html location"(when submit button is clicked)
function sub(){
    let username=document.getElementById('user').value
    let password=document.getElementById('pass').value

    localStorage.setItem('username',username)
    localStorage.setItem('password',password)

//    to open the login page in new tab
    window.open('./login.html','_blank')
}