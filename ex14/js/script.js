const wonders = [
  {
    name: "Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg",
    alt: "Các đảo đá vôi và thuyền du lịch trên Vịnh Hạ Long",
    width: 326,
    height: 312
  },
  {
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg",
    alt: "Không gian bên trong hang Sơn Đoòng với hồ nước và ánh sáng từ cửa hang",
    width: 700,
    height: 438
  },
  {
    name: "Thác Bản Giốc",
    description: "Thác nước nổi tiếng nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg",
    alt: "Nhiều tầng thác Bản Giốc đổ xuống hồ nước màu xanh",
    width: 547,
    height: 365
  },
  {
    name: "Fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.jpg",
    alt: "Cột mốc trên đỉnh Fansipan lúc hoàng hôn",
    width: 678,
    height: 452
  },
  {
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa và miền sông nước trù phú ở phía Nam Việt Nam.",
    image: "images/5-mekong.jpg",
    alt: "Sông Mekong uốn quanh những cánh đồng ở Đồng bằng sông Cửu Long",
    width: 700,
    height: 438
  },
  {
    name: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ thuộc Di sản thiên nhiên thế giới Phong Nha – Kẻ Bàng.",
    image: "images/6-phong-nha.jpg",
    alt: "Cảnh sông ngầm và vòm đá bên trong động Phong Nha",
    width: 617,
    height: 324
  }
];

const grid = document.querySelector(".wonders-grid");

if (grid) {
  wonders.forEach((wonder, index) => {
    const card = document.createElement("article");
    card.className = "wonder-card";

    const image = document.createElement("img");
    image.src = wonder.image;
    image.alt = wonder.alt;
    image.width = wonder.width;
    image.height = wonder.height;
    image.loading = index < 3 ? "eager" : "lazy";
    image.decoding = "async";

    const title = document.createElement("h2");
    title.textContent = `${index + 1}. ${wonder.name}`;

    const description = document.createElement("p");
    description.textContent = wonder.description;

    card.append(image, title, description);
    grid.append(card);
  });
}
