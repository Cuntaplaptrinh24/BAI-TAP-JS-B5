document.getElementById("input-loai-khach-hang").addEventListener("change", () => {
    let loaiKhachHang = document.getElementById("input-loai-khach-hang").value
    let divSoKetNoi = document.getElementById("div-so-ket-noi")

    if (loaiKhachHang === "doanhNghiep") {
        divSoKetNoi.style.display = "block"
    } else {
        divSoKetNoi.style.display = "none"
    }
})

document.getElementById("btn-tinh-cap").addEventListener("click", () => {
    let maKhachHang = document.getElementById("input-ma-khach-hang").value
    let loaiKhachHang = document.getElementById("input-loai-khach-hang").value
    let soKetNoi = Number(document.getElementById("input-so-ket-noi").value)
    let soKenh = Number(document.getElementById("input-so-kenh").value)

    let tongTien = 0
    let result = document.getElementById("result-cap")

    if (maKhachHang === "" || loaiKhachHang === "0" || isNaN(soKenh) || soKenh < 0) {
        result.innerText = "Vui lòng nhập thông tin hợp lệ"
        return
    }

    if (loaiKhachHang === "nhaDan") {
        tongTien = 4.5 + 20.5 + soKenh * 7.5
    } else if (loaiKhachHang === "doanhNghiep") {
        if (isNaN(soKetNoi) || soKetNoi <= 0) {
            result.innerText = "Vui lòng nhập số kết nối hợp lệ"
            return
        }

        if (soKetNoi <= 10) {
            tongTien = 15 + 75 + soKenh * 50
        } else {
            tongTien = 15 + 75 + (soKetNoi - 10) * 5 + soKenh * 50
        }
    }

    result.innerText = `Mã khách hàng: ${maKhachHang}; Tiền cáp: $${tongTien}`
})