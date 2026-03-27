document.getElementById("btn-tinh-dien").addEventListener("click", () => {
    let hoTen = document.getElementById("input-ho-ten-dien").value
    let soKw = Number(document.getElementById("input-so-kw").value)

    let tongTien = 0

    if (soKw <= 50) {
        tongTien = soKw * 500
    } else if (soKw <= 100) {
        tongTien = 50 * 500 + (soKw - 50) * 650
    } else if (soKw <= 200) {
        tongTien = 50 * 500 + 50 * 650 + (soKw - 100) * 850
    } else if (soKw <= 350) {
        tongTien = 50 * 500 + 50 * 650 + 100 * 850 + (soKw - 200) * 1100
    } else {
        tongTien = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (soKw - 350) * 1300
    }

    let result = document.getElementById("result-tien-dien")

    if (hoTen === "" || isNaN(soKw) || soKw < 0) {
        result.innerText = "Vui lòng nhập thông tin hợp lệ"
        return
    }

    result.innerText = `Họ tên: ${hoTen}; Tiền điện: ${tongTien.toLocaleString("vi-VN")} VNĐ`
})