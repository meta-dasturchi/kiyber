/* =========================================================
   KIYBER.UZ — Mahsulotlar bazasi (240 ta mahsulot)
   Bu fayl ham brauzerda (window.KIYBER_DATA), ham Vercel
   backendida (require('../products.js')) ishlatiladi.
   Server buyurtma narxini AYNAN shu fayldan qayta hisoblaydi.
   ========================================================= */
(function (root) {
  "use strict";

  // Kategoriyalar: key, guruh, texnik xususiyat kalitlari
  const CATEGORIES = [
    { key: "gaming-pc", group: "pc", specs: ["cpu", "gpu", "ram", "ssd", "psu"] },
    { key: "office-pc", group: "pc", specs: ["cpu", "ram", "ssd", "os"] },
    { key: "pro-pc", group: "pc", specs: ["cpu", "gpu", "ram", "ssd"] },
    { key: "aio", group: "pc", specs: ["cpu", "ram", "ssd", "display"] },
    { key: "mini-pc", group: "pc", specs: ["cpu", "ram", "ssd", "ports"] },
    { key: "mac", group: "pc", specs: ["chip", "ram", "ssd", "display"] },
    { key: "gaming-laptop", group: "laptop", specs: ["cpu", "gpu", "ram", "ssd", "display"] },
    { key: "business-laptop", group: "laptop", specs: ["cpu", "ram", "ssd", "display"] },
    { key: "ultrabook", group: "laptop", specs: ["cpu", "ram", "ssd", "display"] },
    { key: "monitor", group: "accessory", specs: ["size", "resolution", "refresh", "panel"] },
    { key: "gpu", group: "parts", specs: ["chip", "vram", "boost", "tdp"] },
    { key: "cpu", group: "parts", specs: ["cores", "freq", "socket", "tdp"] },
    { key: "motherboard", group: "parts", specs: ["socket", "chipset", "form", "memory"] },
    { key: "ram", group: "parts", specs: ["capacity", "memtype", "speed", "latency"] },
    { key: "storage", group: "parts", specs: ["capacity", "interface", "read", "write"] },
    { key: "keyboard", group: "accessory", specs: ["kbtype", "switch", "connection", "layout"] },
    { key: "mouse", group: "accessory", specs: ["sensor", "dpi", "weight", "connection"] },
    { key: "headset", group: "accessory", specs: ["driver", "connection", "mic", "weight"] },
    { key: "case", group: "parts", specs: ["form", "fans", "gpulen", "material"] },
    { key: "cooling", group: "parts", specs: ["cooltype", "coolsize", "tdp", "noise"] }
  ];

  // [brend, model, narx (mln so'm), eski narx (mln) yoki 0, [xususiyatlar...], (ixtiyoriy) rasm qidiruv so'zi]
  const RAW = {
    "gaming-pc": [
      ["ASUS", "ROG Strix G16CH", 24.9, 27.5, ["Intel Core i7-13700F", "RTX 4060 Ti 8GB", "16GB DDR4", "1TB NVMe", "700W"], "ASUS ROG Strix G16CH"],
      ["MSI", "MAG Infinite S3 14th", 17.8, 0, ["Intel Core i5-14400F", "RTX 4060 8GB", "16GB DDR5", "1TB NVMe", "650W"], "MSI MAG Infinite S3"],
      ["HP", "OMEN 25L GT15", 22.4, 24.9, ["Intel Core i7-13700F", "RTX 4060 Ti 8GB", "16GB DDR5", "1TB NVMe", "800W"], "HP OMEN 25L"],
      ["Lenovo", "Legion Tower 5i Gen 8", 26.5, 0, ["Intel Core i7-14700F", "RTX 4070 12GB", "32GB DDR5", "1TB NVMe", "750W"], "Lenovo Legion Tower 5"],
      ["Acer", "Predator Orion 3000", 23.1, 25.2, ["Intel Core i7-13700F", "RTX 4060 Ti 8GB", "16GB DDR5", "1TB NVMe", "700W"], "Acer Predator Orion"],
      ["Dell", "Alienware Aurora R16", 41.9, 45.0, ["Intel Core i9-14900KF", "RTX 4080 SUPER 16GB", "32GB DDR5", "2TB NVMe", "1000W"], "Alienware Aurora R16"],
      ["MSI", "MPG Trident AS 14th", 33.2, 0, ["Intel Core i7-14700F", "RTX 4070 SUPER 12GB", "32GB DDR5", "2TB NVMe", "850W"], "MSI Trident"],
      ["ASUS", "ROG Strix G13CHR", 29.7, 32.0, ["Intel Core i7-14700F", "RTX 4070 12GB", "32GB DDR5", "1TB NVMe", "750W"], "ASUS ROG Strix G13"],
      ["HP", "Victus 15L TG02", 13.9, 15.4, ["AMD Ryzen 5 5600G", "RTX 3050 8GB", "16GB DDR4", "512GB NVMe", "400W"], "HP Victus 15L"],
      ["Lenovo", "Legion Tower 7i Gen 8", 48.5, 52.9, ["Intel Core i9-14900K", "RTX 4080 SUPER 16GB", "32GB DDR5", "2TB NVMe", "1000W"], "Lenovo Legion Tower 7"],
      ["Acer", "Nitro N50-656", 15.2, 0, ["Intel Core i5-13400F", "RTX 4060 8GB", "16GB DDR4", "512GB NVMe", "500W"], "Acer Nitro N50"],
      ["CyberPowerPC", "Gamer Xtreme VR GXiVR8060A", 19.6, 21.8, ["Intel Core i5-13400F", "RTX 4060 8GB", "16GB DDR5", "1TB NVMe", "600W"], "CyberPowerPC Gamer Xtreme"]
    ],
    "office-pc": [
      ["HP", "ProDesk 400 G9 SFF", 8.6, 9.4, ["Intel Core i5-12500", "8GB DDR4", "512GB SSD", "Windows 11 Pro"], "HP ProDesk 400"],
      ["Dell", "OptiPlex 7010 SFF", 9.9, 0, ["Intel Core i5-13500", "16GB DDR4", "512GB SSD", "Windows 11 Pro"], "Dell OptiPlex 7010"],
      ["Lenovo", "ThinkCentre M70s Gen 4", 9.2, 10.1, ["Intel Core i5-13400", "16GB DDR4", "512GB SSD", "Windows 11 Pro"], "Lenovo ThinkCentre M70s"],
      ["Acer", "Veriton X2690G", 6.9, 0, ["Intel Core i3-12100", "8GB DDR4", "256GB SSD", "FreeDOS"], "Acer Veriton"],
      ["ASUS", "ExpertCenter D5 SFF D500SE", 8.1, 8.9, ["Intel Core i5-13400", "8GB DDR4", "512GB SSD", "Windows 11 Home"], "ASUS ExpertCenter D5"],
      ["HP", "Elite Tower 600 G9", 11.4, 12.6, ["Intel Core i7-12700", "16GB DDR5", "512GB SSD", "Windows 11 Pro"], "HP Elite Tower 600"],
      ["Dell", "OptiPlex 3000 Tower", 7.4, 0, ["Intel Core i5-12500", "8GB DDR4", "256GB SSD", "Windows 11 Pro"], "Dell OptiPlex 3000"],
      ["Lenovo", "ThinkCentre neo 50s Gen 4", 7.8, 8.5, ["Intel Core i5-13400", "8GB DDR4", "512GB SSD", "FreeDOS"], "Lenovo ThinkCentre neo 50s"],
      ["HP", "Pro Tower 290 G9", 6.4, 0, ["Intel Core i3-12100", "8GB DDR4", "256GB SSD", "FreeDOS"], "HP Pro Tower 290"],
      ["Acer", "Aspire TC-1780", 7.1, 7.9, ["Intel Core i5-13400", "8GB DDR4", "512GB SSD", "Windows 11 Home"], "Acer Aspire TC"],
      ["MSI", "PRO DP180 14th", 8.8, 0, ["Intel Core i5-14400", "16GB DDR5", "512GB SSD", "Windows 11 Home"], "MSI PRO DP180"],
      ["Dell", "Vostro 3020 Tower", 6.7, 7.3, ["Intel Core i3-13100", "8GB DDR4", "512GB SSD", "Ubuntu"], "Dell Vostro 3020"]
    ],
    "pro-pc": [
      ["Dell", "Precision 3680 Tower", 32.5, 35.0, ["Intel Core i7-14700", "NVIDIA RTX 2000 Ada 16GB", "32GB DDR5", "1TB NVMe"], "Dell Precision 3680"],
      ["HP", "Z2 G9 Tower", 29.8, 0, ["Intel Core i7-13700", "NVIDIA RTX A2000 12GB", "32GB DDR5", "1TB NVMe"], "HP Z2 G9"],
      ["Lenovo", "ThinkStation P3 Tower", 31.4, 33.9, ["Intel Core i9-13900", "NVIDIA RTX A4000 16GB", "32GB DDR5", "1TB NVMe"], "Lenovo ThinkStation P3"],
      ["HP", "Z4 G5 Workstation", 58.6, 0, ["Intel Xeon w5-2455X", "NVIDIA RTX 4000 Ada 20GB", "64GB DDR5 ECC", "2TB NVMe"], "HP Z4 G5"],
      ["Dell", "Precision 5860 Tower", 64.9, 69.5, ["Intel Xeon w5-2465X", "NVIDIA RTX 4500 Ada 24GB", "64GB DDR5 ECC", "2TB NVMe"], "Dell Precision 5860"],
      ["Lenovo", "ThinkStation P5", 61.2, 0, ["Intel Xeon w5-2455X", "NVIDIA RTX A4500 20GB", "64GB DDR5 ECC", "2TB NVMe"], "Lenovo ThinkStation P5"],
      ["ASUS", "ProArt Station PD5", 36.9, 39.9, ["Intel Core i9-11900", "NVIDIA RTX 3070 8GB", "32GB DDR4", "1TB NVMe + 2TB HDD"], "ASUS ProArt Station PD5"],
      ["HP", "Z8 Fury G5", 142.0, 0, ["Intel Xeon w9-3495X", "NVIDIA RTX 6000 Ada 48GB", "128GB DDR5 ECC", "4TB NVMe"], "HP Z8 Fury G5"],
      ["Lenovo", "ThinkStation P7", 118.5, 125.0, ["Intel Xeon w7-3465X", "NVIDIA RTX 5000 Ada 32GB", "128GB DDR5 ECC", "4TB NVMe"], "Lenovo ThinkStation P7"],
      ["Dell", "Precision 7960 Tower", 156.0, 0, ["Intel Xeon w9-3475X", "2× NVIDIA RTX 5000 Ada", "256GB DDR5 ECC", "4TB NVMe"], "Dell Precision 7960"],
      ["MSI", "Creator P100X", 47.3, 51.0, ["Intel Core i9-10900K", "RTX 3080 10GB", "64GB DDR4", "2TB NVMe"], "MSI Creator P100X"],
      ["HP", "Z1 G9 Tower", 27.6, 0, ["Intel Core i7-12700", "RTX 3060 12GB", "32GB DDR5", "1TB NVMe"], "HP Z1 G9"]
    ],
    "aio": [
      ["Apple", "iMac 24\" M3", 22.9, 24.5, ["Apple M3 8-core", "8GB unified", "256GB SSD", "24\" 4.5K Retina"], "iMac M3"],
      ["HP", "Pavilion All-in-One 27", 13.4, 0, ["Intel Core i5-13400T", "16GB DDR4", "512GB SSD", "27\" FHD IPS"], "HP Pavilion All-in-One"],
      ["Lenovo", "IdeaCentre AIO 3 27", 11.2, 12.4, ["AMD Ryzen 5 7530U", "8GB DDR4", "512GB SSD", "27\" FHD IPS"], "Lenovo IdeaCentre AIO"],
      ["Dell", "Inspiron 24 5420", 12.6, 0, ["Intel Core i5-1335U", "16GB DDR4", "512GB SSD", "23.8\" FHD Touch"], "Dell Inspiron 24"],
      ["ASUS", "Zen AiO 24 A5402", 11.9, 13.0, ["Intel Core i5-1340P", "16GB DDR4", "512GB SSD", "23.8\" FHD"], "ASUS Zen AiO"],
      ["Acer", "Aspire C24-1800", 9.8, 0, ["Intel Core i5-1335U", "8GB DDR4", "512GB SSD", "23.8\" FHD"], "Acer Aspire C24"],
      ["MSI", "Modern AM242P 12M", 9.4, 10.2, ["Intel Core i5-1235U", "8GB DDR4", "512GB SSD", "23.8\" FHD"], "MSI Modern AM242"],
      ["HP", "EliteOne 840 G9", 18.7, 0, ["Intel Core i7-12700", "16GB DDR5", "512GB SSD", "23.8\" FHD"], "HP EliteOne 840"],
      ["Lenovo", "Yoga AIO 9i", 29.5, 31.9, ["Intel Core i9-13900H", "32GB DDR5", "1TB SSD", "31.5\" 4K"], "Lenovo Yoga AIO 9"],
      ["Dell", "OptiPlex 7410 All-in-One", 15.8, 0, ["Intel Core i5-13500T", "16GB DDR4", "512GB SSD", "23.8\" FHD"], "Dell OptiPlex All-in-One"],
      ["HP", "ENVY Move 24", 16.3, 17.9, ["Intel Core i5-1335U", "16GB DDR4", "512GB SSD", "23.8\" QHD Touch"], "HP ENVY Move"],
      ["Apple", "iMac 24\" M4", 26.4, 0, ["Apple M4 10-core", "16GB unified", "256GB SSD", "24\" 4.5K Retina"], "iMac M4"]
    ],
    "mini-pc": [
      ["Intel", "NUC 13 Pro Kit", 7.9, 8.6, ["Intel Core i5-1340P", "16GB DDR4", "512GB NVMe", "2× Thunderbolt 4, 2× HDMI"], "Intel NUC 13 Pro"],
      ["ASUS", "NUC 14 Pro", 10.2, 0, ["Intel Core Ultra 5 125H", "16GB DDR5", "512GB NVMe", "2× Thunderbolt 4, 2× HDMI"], "ASUS NUC 14 Pro"],
      ["Beelink", "SER7", 7.6, 8.4, ["AMD Ryzen 7 7840HS", "32GB DDR5", "1TB NVMe", "USB4, HDMI, DP"], "Beelink SER7"],
      ["Minisforum", "UM790 Pro", 8.9, 0, ["AMD Ryzen 9 7940HS", "32GB DDR5", "1TB NVMe", "2× USB4, 2× HDMI"], "Minisforum UM790"],
      ["Lenovo", "ThinkCentre M75q Gen 2 Tiny", 6.8, 7.5, ["AMD Ryzen 5 PRO 5650GE", "8GB DDR4", "256GB NVMe", "HDMI, 2× DP"], "ThinkCentre Tiny"],
      ["HP", "Elite Mini 800 G9", 9.6, 0, ["Intel Core i5-12500T", "16GB DDR5", "512GB NVMe", "HDMI, 2× DP"], "HP Elite Mini 800"],
      ["Dell", "OptiPlex Micro 7010", 8.7, 9.3, ["Intel Core i5-13500T", "16GB DDR4", "512GB NVMe", "HDMI, 2× DP"], "Dell OptiPlex Micro"],
      ["GMKtec", "NucBox K8", 7.2, 0, ["AMD Ryzen 7 8845HS", "32GB DDR5", "1TB NVMe", "USB4, HDMI, DP"], "GMKtec NucBox"],
      ["Beelink", "EQ12", 3.4, 3.9, ["Intel N100", "16GB DDR5", "500GB NVMe", "2× HDMI, 2× LAN"], "Beelink EQ12"],
      ["Minisforum", "MS-01", 11.8, 0, ["Intel Core i9-13900H", "32GB DDR5", "1TB NVMe", "2× SFP+ 10G, 2× USB4"], "Minisforum MS-01"],
      ["ASUS", "ExpertCenter PN64", 8.3, 9.0, ["Intel Core i5-12500H", "16GB DDR5", "512GB NVMe", "HDMI, DP, USB-C"], "ASUS PN64"],
      ["ZOTAC", "ZBOX CI669 nano", 6.9, 0, ["Intel Core i7-10750H", "8GB DDR4", "256GB NVMe", "HDMI, DP, 2× LAN"], "ZOTAC ZBOX"]
    ],
    "mac": [
      ["Apple", "Mac mini M2", 8.9, 9.9, ["Apple M2 8-core", "8GB unified", "256GB SSD", "—"], "Mac mini M2"],
      ["Apple", "Mac mini M4", 10.4, 0, ["Apple M4 10-core", "16GB unified", "256GB SSD", "—"], "Mac mini M4"],
      ["Apple", "Mac mini M4 Pro", 19.2, 0, ["Apple M4 Pro 12-core", "24GB unified", "512GB SSD", "—"], "Mac mini M4 Pro"],
      ["Apple", "Mac Studio M2 Max", 30.5, 33.0, ["Apple M2 Max 12-core", "32GB unified", "512GB SSD", "—"], "Mac Studio M2"],
      ["Apple", "Mac Studio M2 Ultra", 59.9, 0, ["Apple M2 Ultra 24-core", "64GB unified", "1TB SSD", "—"], "Mac Studio Ultra"],
      ["Apple", "Mac Pro M2 Ultra", 105.0, 0, ["Apple M2 Ultra 24-core", "64GB unified", "1TB SSD", "—"], "Mac Pro 2023"],
      ["Apple", "MacBook Air 13 M2", 13.5, 14.9, ["Apple M2 8-core", "8GB unified", "256GB SSD", "13.6\" Liquid Retina"], "MacBook Air M2"],
      ["Apple", "MacBook Air 13 M3", 15.6, 0, ["Apple M3 8-core", "8GB unified", "256GB SSD", "13.6\" Liquid Retina"], "MacBook Air M3"],
      ["Apple", "MacBook Air 15 M3", 19.4, 20.9, ["Apple M3 8-core", "16GB unified", "512GB SSD", "15.3\" Liquid Retina"], "MacBook Air 15"],
      ["Apple", "MacBook Pro 14 M3", 23.8, 0, ["Apple M3 8-core", "8GB unified", "512GB SSD", "14.2\" Liquid Retina XDR"], "MacBook Pro 14 M3"],
      ["Apple", "MacBook Pro 14 M4 Pro", 32.6, 34.5, ["Apple M4 Pro 12-core", "24GB unified", "512GB SSD", "14.2\" Liquid Retina XDR"], "MacBook Pro M4"],
      ["Apple", "MacBook Pro 16 M4 Max", 54.8, 0, ["Apple M4 Max 16-core", "48GB unified", "1TB SSD", "16.2\" Liquid Retina XDR"], "MacBook Pro 16"]
    ],
    "gaming-laptop": [
      ["ASUS", "ROG Strix G16 G614JV", 21.5, 23.9, ["Intel Core i7-13650HX", "RTX 4060 8GB", "16GB DDR5", "1TB NVMe", "16\" 165Hz"], "ASUS ROG Strix G16"],
      ["ASUS", "TUF Gaming A15 FA507NV", 14.6, 0, ["AMD Ryzen 7 7735HS", "RTX 4060 8GB", "16GB DDR5", "512GB NVMe", "15.6\" 144Hz"], "ASUS TUF Gaming A15"],
      ["MSI", "Katana 15 B13VFK", 15.9, 17.2, ["Intel Core i7-13620H", "RTX 4060 8GB", "16GB DDR5", "1TB NVMe", "15.6\" 144Hz"], "MSI Katana 15"],
      ["MSI", "Raider GE78 HX", 47.5, 0, ["Intel Core i9-14900HX", "RTX 4080 12GB", "32GB DDR5", "2TB NVMe", "17\" QHD+ 240Hz"], "MSI Raider GE78"],
      ["Lenovo", "Legion 5 Pro 16ARX8", 22.8, 24.6, ["AMD Ryzen 7 7745HX", "RTX 4060 8GB", "16GB DDR5", "1TB NVMe", "16\" WQXGA 240Hz"], "Lenovo Legion 5 Pro"],
      ["Lenovo", "LOQ 15IRH8", 12.4, 0, ["Intel Core i5-12450H", "RTX 3050 6GB", "16GB DDR5", "512GB NVMe", "15.6\" 144Hz"], "Lenovo LOQ"],
      ["HP", "Victus 16-r0", 14.2, 15.5, ["Intel Core i5-13500H", "RTX 4050 6GB", "16GB DDR5", "512GB NVMe", "16.1\" 144Hz"], "HP Victus 16"],
      ["HP", "OMEN 16-wf0", 24.3, 0, ["Intel Core i7-13700HX", "RTX 4070 8GB", "16GB DDR5", "1TB NVMe", "16.1\" QHD 240Hz"], "HP OMEN 16"],
      ["Acer", "Nitro 5 AN515-58", 11.8, 13.1, ["Intel Core i5-12500H", "RTX 3050 4GB", "16GB DDR4", "512GB NVMe", "15.6\" 144Hz"], "Acer Nitro 5"],
      ["Acer", "Predator Helios 16", 29.9, 0, ["Intel Core i7-13700HX", "RTX 4070 8GB", "16GB DDR5", "1TB NVMe", "16\" WQXGA 240Hz"], "Acer Predator Helios 16"],
      ["Dell", "Alienware m16 R2", 33.7, 36.4, ["Intel Core Ultra 7 155H", "RTX 4070 8GB", "16GB DDR5", "1TB NVMe", "16\" QHD+ 240Hz"], "Alienware m16"],
      ["Gigabyte", "AORUS 15 BKF", 20.6, 0, ["Intel Core i7-13700H", "RTX 4060 8GB", "16GB DDR5", "1TB NVMe", "15.6\" QHD 165Hz"], "Gigabyte AORUS 15"]
    ],
    "business-laptop": [
      ["Lenovo", "ThinkPad T14 Gen 4", 17.9, 19.4, ["Intel Core i7-1355U", "16GB DDR5", "512GB SSD", "14\" WUXGA IPS"], "ThinkPad T14"],
      ["Lenovo", "ThinkPad E14 Gen 5", 11.6, 0, ["Intel Core i5-1335U", "16GB DDR4", "512GB SSD", "14\" WUXGA IPS"], "ThinkPad E14"],
      ["Lenovo", "ThinkPad X1 Carbon Gen 11", 28.4, 30.9, ["Intel Core i7-1365U", "32GB LPDDR5", "1TB SSD", "14\" 2.8K OLED"], "ThinkPad X1 Carbon"],
      ["HP", "EliteBook 840 G10", 18.6, 0, ["Intel Core i7-1355U", "16GB DDR5", "512GB SSD", "14\" WUXGA IPS"], "HP EliteBook 840"],
      ["HP", "ProBook 450 G10", 10.9, 11.8, ["Intel Core i5-1335U", "8GB DDR4", "512GB SSD", "15.6\" FHD IPS"], "HP ProBook 450"],
      ["Dell", "Latitude 5440", 13.8, 0, ["Intel Core i5-1345U", "16GB DDR4", "512GB SSD", "14\" FHD IPS"], "Dell Latitude 5440"],
      ["Dell", "Latitude 7440", 19.9, 21.5, ["Intel Core i7-1365U", "16GB LPDDR5", "512GB SSD", "14\" QHD+ IPS"], "Dell Latitude 7440"],
      ["Dell", "Vostro 3520", 8.4, 0, ["Intel Core i5-1235U", "8GB DDR4", "512GB SSD", "15.6\" FHD 120Hz"], "Dell Vostro 3520"],
      ["ASUS", "ExpertBook B5 B5402", 14.3, 15.6, ["Intel Core i7-1260P", "16GB DDR5", "512GB SSD", "14\" FHD IPS"], "ASUS ExpertBook B5"],
      ["Acer", "TravelMate P2 TMP215", 8.9, 0, ["Intel Core i5-1235U", "8GB DDR4", "512GB SSD", "15.6\" FHD IPS"], "Acer TravelMate P2"],
      ["Lenovo", "ThinkBook 15 G4 IAP", 9.7, 10.6, ["Intel Core i5-1235U", "16GB DDR4", "512GB SSD", "15.6\" FHD IPS"], "Lenovo ThinkBook 15"],
      ["HP", "EliteBook 1040 G10", 25.2, 0, ["Intel Core i7-1365U", "32GB DDR5", "1TB SSD", "14\" WQXGA IPS"], "HP EliteBook 1040"]
    ],
    "ultrabook": [
      ["Dell", "XPS 13 9340", 21.4, 22.9, ["Intel Core Ultra 7 155H", "16GB LPDDR5x", "512GB SSD", "13.4\" FHD+ 120Hz"], "Dell XPS 13"],
      ["Dell", "XPS 14 9440", 29.8, 0, ["Intel Core Ultra 7 155H", "32GB LPDDR5x", "1TB SSD", "14.5\" 3.2K OLED"], "Dell XPS 14"],
      ["HP", "Spectre x360 14", 24.6, 26.8, ["Intel Core Ultra 7 155H", "16GB LPDDR5x", "1TB SSD", "14\" 2.8K OLED"], "HP Spectre x360"],
      ["HP", "ENVY x360 13", 13.7, 0, ["Intel Core i7-1250U", "16GB LPDDR4x", "512GB SSD", "13.3\" 2.8K OLED"], "HP ENVY x360"],
      ["ASUS", "Zenbook 14 OLED UX3405", 16.9, 18.2, ["Intel Core Ultra 7 155H", "16GB LPDDR5x", "1TB SSD", "14\" 3K OLED 120Hz"], "ASUS Zenbook 14 OLED"],
      ["ASUS", "Zenbook S 13 OLED UX5304", 18.8, 0, ["Intel Core i7-1355U", "16GB LPDDR5", "1TB SSD", "13.3\" 2.8K OLED"], "ASUS Zenbook S 13"],
      ["Lenovo", "Yoga Slim 7i Gen 9", 17.4, 18.9, ["Intel Core Ultra 7 155H", "16GB LPDDR5x", "1TB SSD", "14\" 2.8K OLED"], "Lenovo Yoga Slim 7"],
      ["Lenovo", "Yoga 9i 2-in-1 Gen 9", 25.9, 0, ["Intel Core Ultra 7 155H", "16GB LPDDR5x", "1TB SSD", "14\" 2.8K OLED Touch"], "Lenovo Yoga 9i"],
      ["Acer", "Swift Go 14 SFG14", 12.8, 13.9, ["Intel Core Ultra 5 125H", "16GB LPDDR5", "512GB SSD", "14\" 2.8K OLED"], "Acer Swift Go 14"],
      ["Microsoft", "Surface Laptop 5", 19.6, 0, ["Intel Core i7-1255U", "16GB LPDDR5x", "512GB SSD", "13.5\" PixelSense Touch"], "Surface Laptop 5"],
      ["Samsung", "Galaxy Book3 Pro 14", 20.3, 22.0, ["Intel Core i7-1360P", "16GB LPDDR5", "512GB SSD", "14\" 2.8K AMOLED 120Hz"], "Galaxy Book3 Pro"],
      ["LG", "gram 14 14Z90R", 16.2, 0, ["Intel Core i7-1360P", "16GB LPDDR5", "512GB SSD", "14\" WUXGA IPS"], "LG gram 14"]
    ],
    "monitor": [
      ["Samsung", "Odyssey G5 27\" LS27CG510", 4.2, 4.8, ["27\"", "2560×1440", "165Hz", "VA"], "Samsung Odyssey G5"],
      ["Samsung", "Odyssey G7 32\" LS32BG700", 8.9, 0, ["32\"", "3840×2160", "144Hz", "IPS"], "Samsung Odyssey G7"],
      ["Samsung", "Odyssey OLED G9 49\"", 21.5, 23.9, ["49\"", "5120×1440", "240Hz", "QD-OLED"], "Samsung Odyssey OLED G9"],
      ["LG", "UltraGear 27GP850-B", 5.6, 0, ["27\"", "2560×1440", "180Hz", "Nano IPS"], "LG UltraGear 27GP850"],
      ["LG", "UltraGear 32GQ950-B", 12.4, 13.6, ["32\"", "3840×2160", "160Hz", "Nano IPS"], "LG UltraGear 32GQ950"],
      ["LG", "27UP850N-W", 5.9, 0, ["27\"", "3840×2160", "60Hz", "IPS"], "LG 27UP850"],
      ["Dell", "UltraSharp U2723QE", 8.1, 8.9, ["27\"", "3840×2160", "60Hz", "IPS Black"], "Dell UltraSharp U2723QE"],
      ["Dell", "S2721DGF", 4.6, 0, ["27\"", "2560×1440", "165Hz", "IPS"], "Dell S2721DGF"],
      ["ASUS", "TUF Gaming VG27AQ", 4.3, 4.9, ["27\"", "2560×1440", "165Hz", "IPS"], "ASUS TUF Gaming VG27AQ"],
      ["ASUS", "ROG Swift PG27AQDM", 12.9, 0, ["27\"", "2560×1440", "240Hz", "OLED"], "ASUS ROG Swift PG27AQDM"],
      ["AOC", "24G2 / 24G2SP", 2.1, 2.4, ["23.8\"", "1920×1080", "165Hz", "IPS"], "AOC 24G2"],
      ["BenQ", "PD2705U", 6.3, 0, ["27\"", "3840×2160", "60Hz", "IPS"], "BenQ PD2705U"]
    ],
    "gpu": [
      ["ASUS", "ROG Strix GeForce RTX 4090 OC", 33.5, 36.0, ["NVIDIA GeForce RTX 4090", "24GB GDDR6X", "2640 MHz", "450W"], "ROG Strix RTX 4090"],
      ["MSI", "GeForce RTX 4080 SUPER Gaming X Slim", 17.9, 0, ["NVIDIA GeForce RTX 4080 SUPER", "16GB GDDR6X", "2625 MHz", "320W"], "MSI RTX 4080 SUPER"],
      ["Gigabyte", "GeForce RTX 4070 Ti SUPER Gaming OC", 12.8, 13.9, ["NVIDIA GeForce RTX 4070 Ti SUPER", "16GB GDDR6X", "2655 MHz", "285W"], "Gigabyte RTX 4070 Ti"],
      ["ASUS", "Dual GeForce RTX 4060 OC", 4.9, 0, ["NVIDIA GeForce RTX 4060", "8GB GDDR6", "2535 MHz", "115W"], "ASUS Dual RTX 4060"],
      ["MSI", "GeForce RTX 4060 Ti Ventus 2X", 6.2, 6.8, ["NVIDIA GeForce RTX 4060 Ti", "8GB GDDR6", "2565 MHz", "160W"], "MSI RTX 4060 Ti Ventus"],
      ["Palit", "GeForce RTX 3060 Dual 12GB", 4.1, 0, ["NVIDIA GeForce RTX 3060", "12GB GDDR6", "1777 MHz", "170W"], "Palit RTX 3060"],
      ["Sapphire", "Pulse Radeon RX 7800 XT", 7.7, 8.4, ["AMD Radeon RX 7800 XT", "16GB GDDR6", "2430 MHz", "263W"], "Sapphire RX 7800 XT"],
      ["PowerColor", "Hellhound Radeon RX 7900 XTX", 13.6, 0, ["AMD Radeon RX 7900 XTX", "24GB GDDR6", "2525 MHz", "355W"], "PowerColor RX 7900 XTX"],
      ["XFX", "Speedster SWFT 210 RX 7600", 3.7, 4.1, ["AMD Radeon RX 7600", "8GB GDDR6", "2655 MHz", "165W"], "XFX RX 7600"],
      ["ASRock", "Intel Arc A770 Phantom Gaming", 4.4, 0, ["Intel Arc A770", "16GB GDDR6", "2200 MHz", "225W"], "Intel Arc A770"],
      ["Gigabyte", "Radeon RX 7700 XT Gaming OC", 6.4, 7.0, ["AMD Radeon RX 7700 XT", "12GB GDDR6", "2584 MHz", "245W"], "Radeon RX 7700 XT"],
      ["ZOTAC", "GeForce RTX 4070 SUPER Twin Edge", 8.9, 0, ["NVIDIA GeForce RTX 4070 SUPER", "12GB GDDR6X", "2475 MHz", "220W"], "ZOTAC RTX 4070"]
    ],
    "cpu": [
      ["Intel", "Core i9-14900K", 7.6, 8.3, ["24 (8P+16E) / 32", "6.0 GHz", "LGA1700", "125W"], "Intel Core i9-14900K"],
      ["Intel", "Core i7-14700K", 5.4, 0, ["20 (8P+12E) / 28", "5.6 GHz", "LGA1700", "125W"], "Intel Core i7-14700K"],
      ["Intel", "Core i5-14600K", 4.0, 4.4, ["14 (6P+8E) / 20", "5.3 GHz", "LGA1700", "125W"], "Intel Core i5-14600K"],
      ["Intel", "Core i5-13400F", 2.4, 0, ["10 (6P+4E) / 16", "4.6 GHz", "LGA1700", "65W"], "Intel Core i5-13400"],
      ["Intel", "Core i3-13100F", 1.3, 1.5, ["4 / 8", "4.5 GHz", "LGA1700", "58W"], "Intel Core i3"],
      ["Intel", "Core Ultra 7 265K", 5.2, 0, ["20 (8P+12E) / 20", "5.5 GHz", "LGA1851", "125W"], "Intel Core Ultra 7"],
      ["AMD", "Ryzen 9 7950X3D", 8.1, 8.9, ["16 / 32", "5.7 GHz", "AM5", "120W"], "Ryzen 9 7950X3D"],
      ["AMD", "Ryzen 7 7800X3D", 5.8, 0, ["8 / 16", "5.0 GHz", "AM5", "120W"], "Ryzen 7 7800X3D"],
      ["AMD", "Ryzen 7 9700X", 4.6, 5.0, ["8 / 16", "5.5 GHz", "AM5", "65W"], "Ryzen 7 9700X"],
      ["AMD", "Ryzen 5 7600", 2.8, 0, ["6 / 12", "5.1 GHz", "AM5", "65W"], "AMD Ryzen 5 7600"],
      ["AMD", "Ryzen 5 5600X", 1.9, 2.2, ["6 / 12", "4.6 GHz", "AM4", "65W"], "AMD Ryzen 5 5600X"],
      ["AMD", "Ryzen 9 9950X", 9.4, 0, ["16 / 32", "5.7 GHz", "AM5", "170W"], "AMD Ryzen 9 9950X"]
    ],
    "motherboard": [
      ["ASUS", "ROG STRIX Z790-E GAMING WIFI", 6.4, 7.0, ["LGA1700", "Intel Z790", "ATX", "4× DDR5"], "ROG STRIX Z790-E"],
      ["MSI", "MAG B760 TOMAHAWK WIFI", 2.9, 0, ["LGA1700", "Intel B760", "ATX", "4× DDR5"], "MSI B760 TOMAHAWK"],
      ["Gigabyte", "B760M DS3H DDR4", 1.6, 1.8, ["LGA1700", "Intel B760", "Micro-ATX", "4× DDR4"], "Gigabyte B760M DS3H"],
      ["ASUS", "TUF GAMING B650-PLUS WIFI", 2.8, 0, ["AM5", "AMD B650", "ATX", "4× DDR5"], "TUF GAMING B650-PLUS"],
      ["MSI", "MPG X670E CARBON WIFI", 6.1, 6.7, ["AM5", "AMD X670E", "ATX", "4× DDR5"], "MSI X670E CARBON"],
      ["Gigabyte", "X670 AORUS ELITE AX", 4.0, 0, ["AM5", "AMD X670", "ATX", "4× DDR5"], "X670 AORUS ELITE"],
      ["ASRock", "B650M Pro RS", 1.9, 2.1, ["AM5", "AMD B650", "Micro-ATX", "4× DDR5"], "ASRock B650M Pro RS"],
      ["ASUS", "PRIME B550M-A", 1.4, 0, ["AM4", "AMD B550", "Micro-ATX", "4× DDR4"], "ASUS PRIME B550M-A"],
      ["MSI", "B450 TOMAHAWK MAX II", 1.3, 1.5, ["AM4", "AMD B450", "ATX", "4× DDR4"], "MSI B450 TOMAHAWK"],
      ["Gigabyte", "Z790 AORUS ELITE AX", 3.9, 0, ["LGA1700", "Intel Z790", "ATX", "4× DDR5"], "Z790 AORUS ELITE"],
      ["ASRock", "Z790 Steel Legend WiFi", 3.4, 3.7, ["LGA1700", "Intel Z790", "ATX", "4× DDR5"], "ASRock Z790 Steel Legend"],
      ["ASUS", "ROG CROSSHAIR X670E HERO", 9.2, 0, ["AM5", "AMD X670E", "ATX", "4× DDR5"], "CROSSHAIR X670E HERO"]
    ],
    "ram": [
      ["Kingston", "FURY Beast DDR5 32GB (2×16GB) 6000", 1.45, 1.6, ["32GB (2×16GB)", "DDR5", "6000 MT/s", "CL36"], "Kingston FURY Beast DDR5"],
      ["Corsair", "Vengeance RGB DDR5 32GB 6000", 1.6, 0, ["32GB (2×16GB)", "DDR5", "6000 MT/s", "CL36"], "Corsair Vengeance RGB DDR5"],
      ["G.Skill", "Trident Z5 RGB 32GB 6400", 1.85, 2.0, ["32GB (2×16GB)", "DDR5", "6400 MT/s", "CL32"], "G.Skill Trident Z5"],
      ["Kingston", "FURY Beast DDR4 16GB (2×8GB) 3200", 0.55, 0, ["16GB (2×8GB)", "DDR4", "3200 MT/s", "CL16"], "Kingston FURY Beast DDR4"],
      ["Corsair", "Vengeance LPX 16GB DDR4 3200", 0.52, 0.6, ["16GB (2×8GB)", "DDR4", "3200 MT/s", "CL16"], "Corsair Vengeance LPX"],
      ["G.Skill", "Ripjaws V 32GB DDR4 3600", 0.98, 0, ["32GB (2×16GB)", "DDR4", "3600 MT/s", "CL18"], "G.Skill Ripjaws V"],
      ["TeamGroup", "T-Force Delta RGB DDR5 32GB", 1.4, 1.55, ["32GB (2×16GB)", "DDR5", "6000 MT/s", "CL38"], "T-Force Delta RGB"],
      ["Crucial", "Pro DDR5 32GB (2×16GB) 5600", 1.15, 0, ["32GB (2×16GB)", "DDR5", "5600 MT/s", "CL46"], "Crucial DDR5"],
      ["ADATA", "XPG Lancer RGB DDR5 32GB", 1.35, 1.5, ["32GB (2×16GB)", "DDR5", "6000 MT/s", "CL30"], "XPG Lancer"],
      ["Patriot", "Viper Steel DDR4 16GB 3600", 0.62, 0, ["16GB (2×8GB)", "DDR4", "3600 MT/s", "CL18"], "Patriot Viper Steel"],
      ["Corsair", "Dominator Platinum RGB DDR5 64GB", 3.6, 3.9, ["64GB (2×32GB)", "DDR5", "6600 MT/s", "CL32"], "Corsair Dominator Platinum"],
      ["Kingston", "FURY Renegade DDR5 32GB 7200", 2.1, 0, ["32GB (2×16GB)", "DDR5", "7200 MT/s", "CL38"], "Kingston FURY Renegade"]
    ],
    "storage": [
      ["Samsung", "990 PRO 2TB NVMe", 2.4, 2.7, ["2TB", "PCIe 4.0 NVMe M.2", "7450 MB/s", "6900 MB/s"], "Samsung 990 PRO"],
      ["Samsung", "980 PRO 1TB NVMe", 1.3, 0, ["1TB", "PCIe 4.0 NVMe M.2", "7000 MB/s", "5000 MB/s"], "Samsung 980 PRO"],
      ["Samsung", "870 EVO 1TB SATA", 1.05, 1.2, ["1TB", "SATA III 2.5\"", "560 MB/s", "530 MB/s"], "Samsung 870 EVO"],
      ["WD", "Black SN850X 2TB", 2.2, 0, ["2TB", "PCIe 4.0 NVMe M.2", "7300 MB/s", "6600 MB/s"], "WD Black SN850X"],
      ["WD", "Blue SN580 1TB", 0.82, 0.95, ["1TB", "PCIe 4.0 NVMe M.2", "4150 MB/s", "4150 MB/s"], "WD Blue SN580"],
      ["WD", "Blue 2TB HDD 7200rpm", 0.78, 0, ["2TB", "SATA III 3.5\" HDD", "215 MB/s", "215 MB/s"], "Western Digital Blue hard drive"],
      ["Seagate", "BarraCuda 2TB HDD", 0.72, 0.8, ["2TB", "SATA III 3.5\" HDD", "220 MB/s", "220 MB/s"], "Seagate BarraCuda"],
      ["Seagate", "IronWolf 4TB NAS HDD", 1.45, 0, ["4TB", "SATA III 3.5\" HDD", "202 MB/s", "202 MB/s"], "Seagate IronWolf"],
      ["Crucial", "P3 Plus 1TB NVMe", 0.85, 0.95, ["1TB", "PCIe 4.0 NVMe M.2", "5000 MB/s", "3600 MB/s"], "Crucial P3"],
      ["Crucial", "MX500 1TB SATA", 0.88, 0, ["1TB", "SATA III 2.5\"", "560 MB/s", "510 MB/s"], "Crucial MX500"],
      ["Kingston", "NV2 1TB NVMe", 0.68, 0.78, ["1TB", "PCIe 4.0 NVMe M.2", "3500 MB/s", "2100 MB/s"], "Kingston NV2"],
      ["Kingston", "KC3000 2TB NVMe", 1.95, 0, ["2TB", "PCIe 4.0 NVMe M.2", "7000 MB/s", "7000 MB/s"], "Kingston KC3000"]
    ],
    "keyboard": [
      ["Logitech", "G PRO X TKL Lightspeed", 2.6, 2.9, ["Mexanik TKL", "GX Tactile", "Lightspeed / Bluetooth / USB", "ANSI"], "Logitech G PRO X keyboard"],
      ["Logitech", "MX Keys S", 1.55, 0, ["Membrana (scissor)", "Low-profile", "Bluetooth / Logi Bolt", "ANSI"], "Logitech MX Keys"],
      ["Logitech", "G915 TKL", 2.9, 3.2, ["Mexanik TKL low-profile", "GL Tactile", "Lightspeed / Bluetooth", "ANSI"], "Logitech G915"],
      ["Razer", "BlackWidow V4 Pro", 3.1, 0, ["Mexanik Full-size", "Razer Green", "USB-C", "ANSI"], "Razer BlackWidow"],
      ["Razer", "Huntsman V3 Pro TKL", 3.0, 3.3, ["Analog optik TKL", "Razer Analog Optical", "USB-C", "ANSI"], "Razer Huntsman"],
      ["HyperX", "Alloy Origins Core", 1.25, 0, ["Mexanik TKL", "HyperX Red", "USB-C", "ANSI"], "HyperX Alloy Origins"],
      ["Corsair", "K70 RGB PRO", 2.05, 2.3, ["Mexanik Full-size", "Cherry MX Red", "USB", "ANSI"], "Corsair K70"],
      ["SteelSeries", "Apex Pro TKL (2023)", 2.85, 0, ["Mexanik TKL", "OmniPoint 2.0", "USB-C", "ANSI"], "SteelSeries Apex Pro"],
      ["Keychron", "K2 V2", 1.05, 1.2, ["Mexanik 75%", "Gateron Brown", "Bluetooth / USB-C", "ANSI"], "Keychron K2"],
      ["Keychron", "Q1 Pro", 2.4, 0, ["Mexanik 75% (alyuminiy)", "K Pro Red", "Bluetooth / USB-C", "ANSI"], "Keychron Q1"],
      ["ASUS", "ROG Strix Scope II 96 Wireless", 2.15, 2.4, ["Mexanik 96%", "ROG NX Snow", "2.4GHz / Bluetooth / USB", "ANSI"], "ROG Strix Scope"],
      ["Redragon", "K552 Kumara", 0.42, 0, ["Mexanik TKL", "Outemu Blue", "USB", "ANSI"], "Redragon K552"]
    ],
    "mouse": [
      ["Logitech", "G PRO X SUPERLIGHT 2", 1.95, 2.2, ["HERO 2", "32 000 DPI", "60 g", "Lightspeed"], "Logitech G PRO X SUPERLIGHT"],
      ["Logitech", "G502 X PLUS", 1.85, 0, ["HERO 25K", "25 600 DPI", "106 g", "Lightspeed"], "Logitech G502"],
      ["Logitech", "MX Master 3S", 1.3, 1.45, ["Darkfield", "8 000 DPI", "141 g", "Bluetooth / Logi Bolt"], "Logitech MX Master"],
      ["Razer", "DeathAdder V3 Pro", 1.9, 0, ["Focus Pro 30K", "30 000 DPI", "63 g", "HyperSpeed"], "Razer DeathAdder"],
      ["Razer", "Viper V3 Pro", 2.1, 2.3, ["Focus Pro 35K", "35 000 DPI", "54 g", "HyperSpeed"], "Razer Viper"],
      ["Razer", "Basilisk V3", 0.85, 0, ["Focus+ 26K", "26 000 DPI", "101 g", "USB"], "Razer Basilisk"],
      ["SteelSeries", "Rival 3", 0.42, 0.5, ["TrueMove Core", "8 500 DPI", "77 g", "USB"], "SteelSeries Rival 3"],
      ["SteelSeries", "Aerox 5 Wireless", 1.55, 0, ["TrueMove Air", "18 000 DPI", "74 g", "2.4GHz / Bluetooth"], "SteelSeries Aerox"],
      ["HyperX", "Pulsefire Haste 2", 0.68, 0.78, ["HyperX 26K", "26 000 DPI", "53 g", "USB"], "HyperX Pulsefire Haste"],
      ["Corsair", "M65 RGB ULTRA", 0.95, 0, ["Marksman 26K", "26 000 DPI", "97 g", "USB"], "Corsair M65"],
      ["Zowie", "EC2-C", 0.98, 1.1, ["PMW3360", "3 200 DPI", "73 g", "USB"], "Zowie EC2"],
      ["Glorious", "Model O 2", 0.9, 0, ["BAMF 2.0", "26 000 DPI", "59 g", "USB"], "Glorious Model O"]
    ],
    "headset": [
      ["HyperX", "Cloud III", 1.2, 1.35, ["53 mm", "3.5mm / USB", "Ajraladigan", "310 g"], "HyperX Cloud III"],
      ["HyperX", "Cloud Alpha Wireless", 2.1, 0, ["50 mm", "2.4GHz simsiz", "Ajraladigan", "335 g"], "HyperX Cloud Alpha"],
      ["Logitech", "G PRO X 2 LIGHTSPEED", 3.0, 3.3, ["50 mm grafen", "Lightspeed / Bluetooth / 3.5mm", "Ajraladigan", "345 g"], "Logitech G PRO X headset"],
      ["Logitech", "G435 LIGHTSPEED", 0.95, 0, ["40 mm", "Lightspeed / Bluetooth", "Ichki beamforming", "165 g"], "Logitech G435"],
      ["Razer", "BlackShark V2 Pro (2023)", 2.4, 2.6, ["50 mm TriForce", "HyperSpeed / Bluetooth", "Ajraladigan", "320 g"], "Razer BlackShark V2"],
      ["Razer", "Kraken V4", 2.05, 0, ["40 mm", "HyperSpeed / Bluetooth / USB", "Yig'iladigan", "345 g"], "Razer Kraken"],
      ["SteelSeries", "Arctis Nova 7", 2.25, 2.5, ["40 mm", "2.4GHz / Bluetooth", "Yig'iladigan", "325 g"], "SteelSeries Arctis Nova 7"],
      ["SteelSeries", "Arctis Nova Pro Wireless", 4.6, 0, ["40 mm", "2.4GHz / Bluetooth", "Yig'iladigan", "337 g"], "Arctis Nova Pro"],
      ["Corsair", "HS80 RGB Wireless", 1.8, 2.0, ["50 mm", "Slipstream 2.4GHz / USB", "Yig'iladigan", "367 g"], "Corsair HS80"],
      ["Corsair", "Virtuoso RGB Wireless XT", 3.2, 0, ["50 mm", "Slipstream / Bluetooth / USB", "Ajraladigan", "404 g"], "Corsair Virtuoso"],
      ["ASUS", "ROG Delta S", 2.3, 2.5, ["50 mm", "USB-C", "Ajraladigan", "300 g"], "ROG Delta S"],
      ["JBL", "Quantum 810 Wireless", 2.0, 0, ["50 mm", "2.4GHz / Bluetooth", "Yig'iladigan", "357 g"], "JBL Quantum 810"]
    ],
    "case": [
      ["Lian Li", "O11 Dynamic EVO", 2.2, 2.45, ["ATX Mid-Tower", "10 tagacha", "426 mm", "Alyuminiy + shisha"], "Lian Li O11 Dynamic"],
      ["NZXT", "H5 Flow", 1.2, 0, ["ATX Mid-Tower", "2 ta (o'rnatilgan)", "365 mm", "Po'lat + shisha"], "NZXT H5 Flow"],
      ["NZXT", "H9 Flow", 2.1, 2.3, ["ATX Mid-Tower", "4 ta (o'rnatilgan)", "435 mm", "Po'lat + shisha"], "NZXT H9"],
      ["Corsair", "4000D Airflow", 1.2, 0, ["ATX Mid-Tower", "2 ta (o'rnatilgan)", "360 mm", "Po'lat + shisha"], "Corsair 4000D"],
      ["Corsair", "5000D Airflow", 2.0, 2.2, ["ATX Mid-Tower", "2 ta (o'rnatilgan)", "420 mm", "Po'lat + shisha"], "Corsair 5000D"],
      ["Fractal Design", "North", 1.9, 0, ["ATX Mid-Tower", "2 ta (o'rnatilgan)", "355 mm", "Yog'och + mesh"], "Fractal Design North"],
      ["Fractal Design", "Meshify 2 Compact", 1.5, 1.65, ["ATX Mid-Tower", "3 ta (o'rnatilgan)", "360 mm", "Po'lat + shisha"], "Fractal Meshify 2"],
      ["Phanteks", "NV7", 2.6, 0, ["Full-Tower", "12 tagacha", "450 mm", "Po'lat + shisha"], "Phanteks NV7"],
      ["be quiet!", "Pure Base 500DX", 1.45, 1.6, ["ATX Mid-Tower", "3 ta (o'rnatilgan)", "369 mm", "Po'lat + shisha"], "Pure Base 500DX"],
      ["Cooler Master", "MasterBox TD500 Mesh V2", 1.3, 0, ["ATX Mid-Tower", "3 ta ARGB", "410 mm", "Po'lat + shisha"], "MasterBox TD500"],
      ["DeepCool", "CH560", 1.15, 1.3, ["E-ATX Mid-Tower", "4 ta ARGB", "380 mm", "Po'lat + shisha"], "DeepCool CH560"],
      ["Montech", "AIR 903 MAX", 1.25, 0, ["E-ATX Mid-Tower", "4 ta (o'rnatilgan)", "400 mm", "Po'lat + mesh"], "Montech AIR 903"]
    ],
    "cooling": [
      ["Noctua", "NH-D15", 1.45, 1.6, ["Havo (2 minorali)", "2× 140 mm", "250W", "24.6 dB(A)"], "Noctua NH-D15"],
      ["DeepCool", "AK620", 0.75, 0, ["Havo (2 minorali)", "2× 120 mm", "260W", "28 dB(A)"], "DeepCool AK620"],
      ["be quiet!", "Dark Rock Pro 5", 1.3, 1.45, ["Havo (2 minorali)", "135 + 120 mm", "270W", "23.3 dB(A)"], "Dark Rock Pro"],
      ["Thermalright", "Peerless Assassin 120 SE", 0.48, 0, ["Havo (2 minorali)", "2× 120 mm", "245W", "25.6 dB(A)"], "Thermalright Peerless Assassin"],
      ["Cooler Master", "Hyper 212 Black Edition", 0.45, 0.52, ["Havo (1 minorali)", "1× 120 mm", "150W", "26 dB(A)"], "Hyper 212"],
      ["ARCTIC", "Liquid Freezer III 360", 1.4, 0, ["Suyuq (AIO)", "360 mm", "300W+", "22.5 dB(A)"], "Arctic Liquid Freezer"],
      ["NZXT", "Kraken Elite 360 RGB", 3.4, 3.7, ["Suyuq (AIO, LCD)", "360 mm", "300W+", "33 dB(A)"], "NZXT Kraken"],
      ["Corsair", "iCUE H150i ELITE LCD XT", 3.1, 0, ["Suyuq (AIO, LCD)", "360 mm", "300W+", "34 dB(A)"], "Corsair H150i"],
      ["Lian Li", "Galahad II Trinity 360", 1.9, 2.1, ["Suyuq (AIO)", "360 mm", "300W+", "29 dB(A)"], "Lian Li Galahad"],
      ["DeepCool", "LS720", 1.35, 0, ["Suyuq (AIO)", "360 mm", "300W", "32.9 dB(A)"], "DeepCool LS720"],
      ["ARCTIC", "P12 PWM PST (5 dona)", 0.38, 0.45, ["Korpus ventilyatori", "5× 120 mm", "—", "22.5 dB(A)"], "Arctic P12"],
      ["Noctua", "NF-A12x25 PWM", 0.42, 0, ["Korpus ventilyatori", "1× 120 mm", "—", "22.6 dB(A)"], "Noctua NF-A12x25"]
    ]
  };

  // Deterministik "tasodifiy" son (har safar bir xil natija)
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function slugify(s) {
    return String(s).toLowerCase().replace(/["'!]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  const toSom = (m) => Math.round(m * 1000) * 1000; // mln -> so'm (1000 ga yaxlitlangan)

  const PRODUCTS = [];
  let seq = 0;
  CATEGORIES.forEach((cat) => {
    (RAW[cat.key] || []).forEach((row) => {
      const [brand, model, price, old, specVals, imgQuery] = row;
      seq++;
      const id = "k" + String(seq).padStart(3, "0");
      const h = hash(brand + model);
      const specs = {};
      cat.specs.forEach((k, i) => { if (specVals[i] && specVals[i] !== "—") specs[k] = specVals[i]; });
      PRODUCTS.push({
        id,
        slug: slugify(brand + " " + model),
        category: cat.key,
        group: cat.group,
        brand,
        model,
        name: brand + " " + model,
        price: toSom(price),
        oldPrice: old ? toSom(old) : null,
        stock: 3 + (h % 38),
        rating: Math.round((4.1 + ((h >>> 7) % 9) / 10) * 10) / 10,
        reviews: 12 + ((h >>> 3) % 480),
        sold: 20 + ((h >>> 11) % 1900),
        popularity: (h >>> 5) % 1000,
        addedAt: Date.UTC(2025, 0, 1) + (((h >>> 9) % 600) * 86400000),
        specs,
        imageQuery: imgQuery || brand + " " + model
      });
    });
  });

  /* O'zingizning rasmlaringiz uchun:
     assets/images/products/ papkasiga rasm qo'ying va shu yerga yozing, masalan:
     "k001": "assets/images/products/k001.jpg"
     Bu yerda ko'rsatilgan rasm har doim birinchi o'rinda ishlatiladi. */
  const LOCAL_IMAGES = {};

  const DATA = { CATEGORIES, PRODUCTS, LOCAL_IMAGES };
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
  else root.KIYBER_DATA = DATA;
})(typeof window !== "undefined" ? window : globalThis);
