const KY_QUAN_LIST = [
  {
    ten: "Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    anh: "images/1-vinh-ha-long.jpg",
    alt: "Toàn cảnh biển xanh và hàng dừa tại Vịnh Hạ Long",
  },
  {
    ten: "Hang Sơn Đoòng",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    anh: "images/2-son-doong.jpg",
    alt: "Vòm hang ngập ánh sáng xanh bên trong Hang Sơn Đoòng",
  },
  {
    ten: "Thác Bản Giốc",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    anh: "images/3-thac-ban-gioc.jpg",
    alt: "Dòng thác nhiều tầng giữa núi rừng tại Thác Bản Giốc",
  },
  {
    ten: "Fansipan",
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    anh: "images/4-fansipan.jpg",
    alt: "Biển mây trắng nhìn từ đỉnh núi Fansipan",
  },
  {
    ten: "Đồng bằng sông Cửu Long",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    anh: "images/5-mekong.jpg",
    alt: "Cảnh sinh hoạt chợ nổi trên sông tại Đồng bằng sông Cửu Long",
  },
  {
    ten: "Động Phong Nha",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    anh: "images/6-phong-nha.jpg",
    alt: "Hệ thống thạch nhũ được chiếu sáng trong Động Phong Nha",
  },
];

function isValidWonder(item) {
  return Boolean(
    item &&
      typeof item.ten === "string" &&
      item.ten.trim() &&
      typeof item.moTa === "string" &&
      item.moTa.trim() &&
      typeof item.anh === "string" &&
      item.anh.trim()
  );
}

function formatWonderTitle(index, name) {
  return `${index + 1}. ${name}`;
}

function createWonderCard(item, index) {
  const article = document.createElement("article");
  article.className = "the";

  const image = document.createElement("img");
  image.className = "anh-ky-quan";
  image.src = item.anh;
  image.alt = typeof item.alt === "string" && item.alt.trim() ? item.alt : item.ten;
  image.decoding = "async";

  const body = document.createElement("div");
  body.className = "noi-dung-the";

  const heading = document.createElement("h2");
  heading.className = "ten-ky-quan";
  heading.textContent = formatWonderTitle(index, item.ten);

  const description = document.createElement("p");
  description.className = "mo-ta-ky-quan";
  description.textContent = item.moTa;

  body.append(heading, description);
  article.append(image, body);

  return article;
}

function renderWonders(container, list) {
  if (!container) {
    return 0;
  }

  const validItems = Array.isArray(list) ? list.filter(isValidWonder) : [];
  if (validItems.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "thong-bao-trong";
    emptyMessage.textContent = "Hiện chưa có dữ liệu kỳ quan để hiển thị.";
    container.replaceChildren(emptyMessage);
    return 0;
  }

  const fragment = document.createDocumentFragment();
  validItems.forEach((item, index) => {
    fragment.appendChild(createWonderCard(item, index));
  });

  container.replaceChildren(fragment);
  return validItems.length;
}

function initWonderGallery() {
  const gridContainer = document.getElementById("luoi-ky-quan");
  if (!gridContainer) {
    return;
  }

  renderWonders(gridContainer, KY_QUAN_LIST);
}

document.addEventListener("DOMContentLoaded", () => {
  initWonderGallery();
});