document.getElementById("btn-tinh-thue").addEventListener("click", () => {
    let hoTen = document.getElementById("input-ho-ten-thue").value
    let tongThuNhapNam = Number(document.getElementById("input-thu-nhap-nam").value)
    let soNguoiPhuThuoc = Number(document.getElementById("input-nguoi-phu-thuoc").value)

    let thuNhapChiuThue = tongThuNhapNam - 4000000 - soNguoiPhuThuoc * 1600000
    let tienThue = 0

    if (thuNhapChiuThue <= 0) {
        tienThue = 0
    } else if (thuNhapChiuThue <= 60000000) {
        tienThue = thuNhapChiuThue * 0.05
    } else if (thuNhapChiuThue <= 120000000) {
        tienThue = thuNhapChiuThue * 0.1
    } else if (thuNhapChiuThue <= 210000000) {
        tienThue = thuNhapChiuThue * 0.15
    } else if (thuNhapChiuThue <= 384000000) {
        tienThue = thuNhapChiuThue * 0.2
    } else if (thuNhapChiuThue <= 624000000) {
        tienThue = thuNhapChiuThue * 0.25
    } else if (thuNhapChiuThue <= 960000000) {
        tienThue = thuNhapChiuThue * 0.3
    } else {
        tienThue = thuNhapChiuThue * 0.35
    }

    let result = document.getElementById("result-thue")

    if (
        hoTen === "" ||
        isNaN(tongThuNhapNam) ||
        isNaN(soNguoiPhuThuoc) ||
        tongThuNhapNam < 0 ||
        soNguoiPhuThuoc < 0
    ) {
        result.innerText = "Vui lòng nhập thông tin hợp lệ"
        return
    }

    result.innerText = `Họ tên: ${hoTen}; Tiền thuế thu nhập cá nhân: ${tienThue.toLocaleString("vi-VN")} VNĐ`
})