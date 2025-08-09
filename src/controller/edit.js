const param = new URLSearchParams(window.location.search);
let id;
if(param.has('id')){
  id = param.get('id')
}
// console.log(id);

// lấy input
const inputTitle = document.getElementById('title');
const inputQuantity = document.getElementById('quantity');
const inputImage = document.getElementById('imageUrl');
const inputCategory = document.getElementById('category');

const getProductById = async () => {
  try {
    if(!id)
      return;

    const res = await fetch(`http://localhost:3000/products/${id}`);
    const data = await res.json();
    // console.log(data);

    // đổ dữ liệu vào form
    inputTitle.value = data.title;
    inputQuantity.value = data.quantity;
    inputImage.value = data.imageUrl;
    inputCategory.value = data.category;
    
  } catch (error) {
    console.log(error);
  }
}

getProductById();


const handleSubmit = async (e) => {
  // loại bỏ hành vi hành vi mặc định: tải trang
  e.preventDefault();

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

  // cập nhật dữ liệu vào db

  try {
    await fetch(`http://localhost:3000/products/${id}`,{
      method: 'put',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })

    // chuyển trang
    location.href = 'list.html'
    alert("Cập nhật thành công")
  } catch (error) {
    console.error(error);
  }
  
}