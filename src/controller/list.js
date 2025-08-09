const getAllProduct = async () => {
  try {
    // call api từ db.json
    const res = await fetch(`http://localhost:3000/products`);
    // console.log(res);
    const data = await res.json();
    console.log(data);

    // duyệt mảng tạo tr
    const trList = data.map((item,index)=>{
      return `
        <tr>
          <th scope="row">${index+1}</th>
          <td>${item.title}</td>
          <td>${item.quantity}</td>
          <td>
            <img height="70" src="${item.imageUrl}" alt="">
          </td>
          <td>${item.category}</td>
          <td>
            <button onClick="handleDelete(${item.id})" class="btn btn-danger">Xóa</button>
            <a href="edit.html?id=${item.id}" class="btn btn-warning">Cập nhật</a>
          </td>
        </tr>
      `
    }).join(''); // join: chuyển mảng -> chuỗi

    // đổ dữ liệu ra bảng
    const tbodyElement = document.querySelector('tbody');
    tbodyElement.innerHTML = trList;

  } catch (error) {
    console.log(error);
  }
}

getAllProduct();

const handleDelete = async (id) => {
  // console.log(id);
  try {
    if(window.confirm(("Bạn có chắc chắn muốn xóa không?"))){
      const res = await fetch(`http://localhost:3000/products/${id}`,{
        method: "delete"
      })
      if(res.ok){
        alert(("Xóa thành công"))
      }
    }
  } catch (error) {
    console.log(error);
  }
}