document.getElementById("btn-tuyen-sinh").addEventListener("click", () => {
    let diemChuan = Number(document.getElementById("input-diem-chuan").value)
    let diemMon1 = Number(document.getElementById("input-mon-1").value)
    let diemMon2 = Number(document.getElementById("input-mon-2").value)
    let diemMon3 = Number(document.getElementById("input-mon-3").value)
    let khuVuc = document.getElementById("input-khu-vuc").value
    let doiTuong = document.getElementById("input-doi-tuong").value

    let diemKhuVuc = 0
    let diemDoiTuong = 0

    if (khuVuc === "A") {
        diemKhuVuc = 2
    } else if (khuVuc === "B") {
        diemKhuVuc = 1
    } else if (khuVuc === "C") {
        diemKhuVuc = 0.5
    } else {
        diemKhuVuc = 0
    }

    if (doiTuong === "1") {
        diemDoiTuong = 2.5
    } else if (doiTuong === "2") {
        diemDoiTuong = 1.5
    } else if (doiTuong === "3") {
        diemDoiTuong = 1
    } else {
        diemDoiTuong = 0
    }

    let tongDiem = diemMon1 + diemMon2 + diemMon3 + diemKhuVuc + diemDoiTuong

    let result = document.getElementById("result-tuyen-sinh")

    if (
        isNaN(diemChuan) ||
        isNaN(diemMon1) ||
        isNaN(diemMon2) ||
        isNaN(diemMon3)
    ) {
        result.innerText = "Vui lòng nhập đầy đủ thông tin"
        return
    }

    if (diemMon1 === 0 || diemMon2 === 0 || diemMon3 === 0) {
        result.innerText = "Bạn đã rớt. Có môn bị 0 điểm"
        return
    }

    if (tongDiem >= diemChuan) {
        result.innerText = `Bạn đã đậu. Tổng điểm là: ${tongDiem}`
    } else {
        result.innerText = `Bạn đã rớt. Tổng điểm là: ${tongDiem}`
    }
})