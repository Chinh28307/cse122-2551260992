const DU_LIEU_MUC = {
  html: {
    tieuDe: "Bài tập HTML cơ bản",
    moDau: "Thiết kế trang web có nội dung như sau:",
    dongGiua: [
      "Trung Tâm Tin học – ĐH KHTN",
      "Chào mừng các bạn đến với ngôn ngữ HTML"
    ],
    menuCon: [
      {
        id: "dao-chuoi",
        nhan: "Đảo chuỗi",
        moDau: "Yêu cầu bài tập Đảo chuỗi:",
        dongGiua: [
          "Nhập một chuỗi ký tự bất kỳ và in ra chuỗi đảo ngược tương ứng.",
          "Ví dụ: \"HTML5\" → \"5LMTH\""
        ]
      },
      {
        id: "phan-tich-chuoi",
        nhan: "Phân tích chuỗi",
        moDau: "Yêu cầu bài tập Phân tích chuỗi:",
        dongGiua: [
          "Thống kê tổng số ký tự, số từ và số chữ số trong chuỗi nhập vào.",
          "Hiển thị kết quả rõ ràng, bỏ qua khoảng trắng dư thừa."
        ]
      },
      {
        id: "tim-thay-the",
        nhan: "Tìm và thay thế",
        moDau: "Yêu cầu bài tập Tìm và thay thế:",
        dongGiua: [
          "Cho phép nhập chuỗi gốc, từ cần tìm và từ thay thế.",
          "Trả về chuỗi mới sau khi thay thế toàn bộ vị trí khớp."
        ]
      }
    ]
  },
  js: {
    tieuDe: "Bài tập Ngôn ngữ JavaScript",
    moDau: "Thực hành cú pháp cơ bản của JavaScript:",
    dongGiua: [
      "Làm việc với biến, kiểu dữ liệu, câu lệnh rẽ nhánh và vòng lặp.",
      "Tách mã xử lý sang tệp script.js riêng biệt."
    ],
    menuCon: [
      {
        id: "bien-kieu-du-lieu",
        nhan: "Biến và kiểu dữ liệu",
        moDau: "Nội dung bài tập:",
        dongGiua: ["Khai báo let/const và kiểm tra kiểu bằng toán tử typeof."]
      },
      {
        id: "cau-lenh-dieu-kien",
        nhan: "Điều kiện và vòng lặp",
        moDau: "Nội dung bài tập:",
        dongGiua: ["Dùng if/else, switch và vòng lặp for/while để giải bài toán."]
      },
      {
        id: "ham-su-kien",
        nhan: "Hàm và sự kiện",
        moDau: "Nội dung bài tập:",
        dongGiua: ["Xử lý tương tác người dùng bằng addEventListener."]
      }
    ]
  },
  "doi-tuong": {
    tieuDe: "Các đối tượng trong JavaScript",
    moDau: "Luyện tập với các đối tượng dựng sẵn:",
    dongGiua: [
      "Thao tác ngày giờ, chuỗi, mảng và biểu thức toán học.",
      "Ứng dụng định dạng chuẩn tiếng Việt với Intl."
    ],
    menuCon: [
      {
        id: "doi-tuong-date",
        nhan: "Đối tượng Date",
        moDau: "Nội dung bài tập:",
        dongGiua: ["Tạo lịch ngày, kiểm tra năm nhuận và lấy tên thứ trong tuần."]
      },
      {
        id: "doi-tuong-string",
        nhan: "Đối tượng String",
        moDau: "Nội dung bài tập:",
        dongGiua: ["Sử dụng trim, split, replaceAll và chuẩn hóa chuỗi."]
      },
      {
        id: "doi-tuong-array",
        nhan: "Đối tượng Array",
        moDau: "Nội dung bài tập:",
        dongGiua: ["Thực hành map, filter, reduce trên danh sách dữ liệu."]
      }
    ]
  },
  css: {
    tieuDe: "CSS và bố cục hiện đại",
    moDau: "Thiết kế giao diện thích ứng với CSS3:",
    dongGiua: [
      "Kết hợp CSS Grid Areas cho khung trang và Flexbox cho thành phần con.",
      "Hỗ trợ thiết bị di động bằng @media và chế độ tối prefers-color-scheme."
    ],
    menuCon: [
      {
        id: "grid-areas",
        nhan: "CSS Grid Areas",
        moDau: "Nội dung bài tập:",
        dongGiua: ["Khai báo grid-template-areas: \"banner banner banner\" \"menu main qc\"."]
      },
      {
        id: "flexbox-can-chinh",
        nhan: "Flexbox",
        moDau: "Nội dung bài tập:",
        dongGiua: ["Căn chỉnh logo, tiêu đề, menu ngang và banner quảng cáo."]
      },
      {
        id: "media-queries",
        nhan: "Media Queries",
        moDau: "Nội dung bài tập:",
        dongGiua: ["Chuyển bố cục 3 cột thành 1 cột khi màn hình nhỏ hơn 768px."]
      }
    ]
  }
};

const menuLinks = document.querySelectorAll(".menu-doc a[data-section]");
const tieuDeMuc = document.getElementById("tieu-de-muc");
const menuConList = document.getElementById("menu-con-list");
const khungNd = document.getElementById("khung-nd");

function hienThiNoiDung(moDau, danhSachDong) {
  if (!khungNd) return;
  khungNd.textContent = "";

  const pMoDau = document.createElement("p");
  pMoDau.className = "khung-nd-mo-dau";
  pMoDau.textContent = moDau;

  const khoiGiua = document.createElement("div");
  khoiGiua.className = "khung-nd-giua";

  danhSachDong.forEach((dong) => {
    const p = document.createElement("p");
    p.textContent = dong;
    khoiGiua.appendChild(p);
  });

  khungNd.append(pMoDau, khoiGiua);
}

function capNhatMenuCon(sectionKey, danhSachSub) {
  if (!menuConList) return;
  menuConList.textContent = "";

  danhSachSub.forEach((muc) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `#${muc.id}`;
    a.dataset.section = sectionKey;
    a.dataset.sub = muc.id;
    a.textContent = muc.nhan;
    li.appendChild(a);
    menuConList.appendChild(li);
  });
}

menuLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const key = link.dataset.section;
    const data = key ? DU_LIEU_MUC[key] : null;
    if (!data) return;

    event.preventDefault();

    menuLinks.forEach((item) => {
      item.classList.remove("active");
      item.removeAttribute("aria-current");
    });
    link.classList.add("active");
    link.setAttribute("aria-current", "page");

    if (tieuDeMuc) {
      tieuDeMuc.textContent = data.tieuDe;
    }

    capNhatMenuCon(key, data.menuCon);
    hienThiNoiDung(data.moDau, data.dongGiua);
  });
});

if (menuConList) {
  menuConList.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-sub]");
    if (!link) return;

    event.preventDefault();

    const activeMain = document.querySelector(".menu-doc a.active");
    const sectionKey = link.dataset.section || activeMain?.dataset.section || "html";
    const sectionData = DU_LIEU_MUC[sectionKey];
    const subData = sectionData?.menuCon.find((item) => item.id === link.dataset.sub);
    if (!subData) return;

    menuConList.querySelectorAll("a").forEach((item) => {
      item.removeAttribute("aria-current");
    });
    link.setAttribute("aria-current", "true");

    hienThiNoiDung(subData.moDau, subData.dongGiua);
  });
}