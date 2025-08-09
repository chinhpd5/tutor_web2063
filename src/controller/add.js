const handleSubmit = async (e) => {
  // loại bỏ hành vi hành vi mặc định: tải trang
  e.preventDefault();

  // lấy input
  const inputTitle = document.getElementById('title');
  const inputQuantity = document.getElementById('quantity');
  const inputImage = document.getElementById('imageUrl');
  const inputCategory = document.getElementById('category');

  // validate 
  if(inputTitle.value == '' || inputTitle.value == null){
    alert("Không để trống tên sản phẩm")
    inputTitle.focus();
    return;
  }

  if(inputQuantity.value == '' || inputQuantity.value == null || inputQuantity.value < 0){
    alert("Không để trống số lượng hoặc số lượng nhỏ hơn 0")
    inputQuantity.focus();
    return;
  }

  if(inputImage.value == '' || inputImage.value == null){
    alert("Không để trống hình ảnh")
    inputImage.focus();
    return;
  }

  // lấy data
  const data = {
    title: inputTitle.value,
    quantity: inputQuantity.value,
    imageUrl: inputImage.value,
    category: inputCategory.value
  }
  // console.log(data);

  // thêm mới dữ liệu vào db

  try {
    await fetch(`http://localhost:3000/products`,{
      method: 'post',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })

    // chuyển trang
    location.href = 'list.html'
    alert("Thêm thành công")
  } catch (error) {
    console.error(error);
  }
  
}