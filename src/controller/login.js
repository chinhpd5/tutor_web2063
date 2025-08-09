const handleSubmit = async (e) => {
  e.preventDefault();

  // lấy input
  const inputEmail = document.getElementById('email')
  const inputPassword = document.getElementById('password')


  const regexEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g
  // validate
  if(inputEmail.value == ''|| inputEmail.value == null || !regexEmail.test(inputEmail.value)){
    alert("Không để trống email hoặc email sai định dạng")
    inputEmail.focus();
    return;
  }

  if(inputPassword.value == null || inputPassword.value == '' || inputPassword.value.length < 6){
    alert("Không để trống mật khẩu hoặc mật khẩu cần lớn hơn 6 ký tự");
    inputPassword.focus();
    return;
  }

  const data = {
    email: inputEmail.value,
    password: inputPassword.value
  }

  // console.log(data);
  try {
    const res = await fetch(`http://localhost:3000/login`,{
      method: 'post',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })

    if(!res.ok){
      const resMessage = await res.json();
      alert(resMessage)
    }else{
      // lưu trữ vào localStorge
      const resData = await res.json();
      localStorage.setItem('user',resData.user.email)

      location.href = 'list.html'
      alert("Đăng nhập thành công") 
    }
  } catch (error) {
    console.log(error);
  }
}