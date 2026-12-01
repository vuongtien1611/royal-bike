const brandImages = {
  'Califa': 'ChatGPT Image Nov 25, 2026, 12_55_16 PM-1.png',
  'Thống Nhất': 'ChatGPT Image Nov 25, 2026, 12_55_18 PM-2.png',
  'Life': 'ChatGPT Image Nov 25, 2026, 12_55_19 PM-3.png',
  'Hector': 'ChatGPT Image Nov 25, 2026, 12_55_20 PM-4.png',
  'Calli': 'ChatGPT Image Nov 25, 2026, 12_55_21 PM-5.png',
  'Fornix': 'ChatGPT Image Nov 25, 2026, 12_55_22 PM-6.png',
  'Miamor': 'ChatGPT Image Nov 25, 2026, 12_55_23 PM-7.png',
  'QT': 'ChatGPT Image Nov 25, 2026, 12_55_24 PM-8.png',
  'Royalbaby': 'ChatGPT Image Nov 25, 2026, 12_55_25 PM-9.png',
  'Cavanio': 'ChatGPT Image Nov 25, 2026, 12_55_26 PM-10.png'
};

(async () => {
  for (const [brand, file] of Object.entries(brandImages)) {
    const url = 'http://localhost:3000/images/anh-thuong-hieu/' + encodeURIComponent(file);
    const res = await fetch(url);
    console.log(brand, ':', res.status);
  }
})();
