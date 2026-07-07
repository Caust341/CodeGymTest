const manager = new CongNhanManager();

const form = document.getElementById("worker-form");
const id = document.getElementById("worker-id");
const hoTen = document.getElementById("hoTen");
const ngaySinh = document.getElementById("ngaySinh");
const diaChi = document.getElementById("diaChi");
const luong = document.getElementById("luong");
const chucVu = document.getElementById("chucVu");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");

function displayWorkers() {
    const display = document.getElementById("worker-list");
    display.innerHTML = ""; 

    const sortedList = manager.getSortedList();

    sortedList.forEach((worker, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${worker.hoTen}</td>
            <td>${worker.ngaySinh}</td>
            <td>${worker.diaChi}</td>
            <td>${worker.luong}</td>
            <td>${worker.chucVu}</td>
            <td>
                <button onclick="startEdit('${worker.id}')">Sửa</button>
                <button onclick="deleteWorker('${worker.id}')">Xóa</button>
            </td>
        `;

        display.appendChild(row);
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    const currentId = id.value;
      
    const newData = {
        hoTen: hoTen.value,
        ngaySinh: ngaySinh.value,
        diaChi: diaChi.value,
        luong: luong.value,
        chucVu: chucVu.value
    };

    if (currentId === "") {
        const newWorker = new CongNhan(null, newData.hoTen, newData.ngaySinh, newData.diaChi, newData.luong, newData.chucVu);
        manager.addWorker(newWorker);
    } else {
        manager.updateWorker(currentId, newData);
        
        
        submitBtn.innerText = "Thêm mới";
        cancelBtn.style.display = "none";
    }

    form.reset(); 
    id.value = ""; 
    displayWorkers(); 
});

window.deleteWorker = function(id) {
    if(confirm("Bạn có chắc chắn muốn xóa?")) {
        manager.deleteWorker(id);
        displayWorkers();
    }
};

window.startEdit = function(id) {
    const sortedList = manager.getSortedList();
    const workerToEdit = sortedList.find(worker => worker.id === id);

    hoTenI.value = workerToEdit.hoTen;
    ngaySinh.value = workerToEdit.ngaySinh;
    diaChivalue = workerToEdit.diaChi;
    luong.value = workerToEdit.luong;
    chucVu.value = workerToEdit.chucVu;

    submitBtn.innerText = "Cập nhật";
    cancelBtn.style.display = "inline-block";
};

cancelBtn.addEventListener("click", () => {
    form.reset();
    id.value = "";
    submitBtn.innerText = "Thêm mới";
    cancelBtn.style.display = "none";
});

document.addEventListener("DOMContentLoaded", displayWorkers);