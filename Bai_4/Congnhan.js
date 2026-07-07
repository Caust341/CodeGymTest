class CongNhan {
    constructor(id, hoTen, ngaySinh, diaChi, luong, chucVu) {
        this.id = id || Date.now().toString(); 
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.diaChi = diaChi;
        this.luong = luong;
        this.chucVu = chucVu;
    }
}