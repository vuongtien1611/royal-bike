import { a as e, n as t, t as n } from "./jsx-runtime-BiX_BIZ9-v26.js";
import { t as r } from "./link-Bh8fCMLz-v26.js";
import { t as i } from "./circle-check-D4MGNVIg-v26.js";
import { t as a } from "./loader-circle-BZ68vuM9-v26.js";
import { t as o } from "./shield-check-CXgSFEa9-v26.js";
import { t as plusIcon } from "./plus-DQMRBMOK-v26.js";
import { t as minusIcon } from "./minus-CwyhE3I6-v26.js";
import { t as trashIcon } from "./trash-2-BQ3cXR1v-v26.js";
import { t as searchIcon } from "./search-F7MXktEA-v26.js";
import { t as closeIcon } from "./x-DaE0dMbp-v26.js";
import { g as s, x as c } from "./index-v26.js";
import { r as l } from "./format-CLku4pkV-v26.js";
import { t as u } from "./image-B59RELTd-v26.js";
import { t as d } from "./Breadcrumbs-DNUgEudh-v26.js";

var f = e(t()), p = n();
var FORM_KEY = "royal-bike-checkout-form-v1";
var SEL_KEY = "royal-bike-checkout-selected-v1";
var m = { customer_name: "", phone: "", email: "", address: "", note: "", payment_method: "cod" };
var PRICE_RANGES = [
  { key: "", label: "Tất cả mức giá", min: 0, max: 1e12 },
  { key: "duoi-3", label: "Dưới 3 triệu", min: 0, max: 3e6 },
  { key: "3-5", label: "3 – 5 triệu", min: 3e6, max: 5e6 },
  { key: "5-8", label: "5 – 8 triệu", min: 5e6, max: 8e6 },
  { key: "tren-8", label: "Trên 8 triệu", min: 8e6, max: 1e12 }
];
var CAT_OPTS = [
  { key: "", label: "Tất cả danh mục" },
  { key: "xe-dap-tre-em", label: "Trẻ em" },
  { key: "xe-dap-hoc-sinh", label: "Học sinh" },
  { key: "xe-dap-dia-hinh", label: "Người lớn" },
  { key: "xe-dap-dua", label: "Xe đạp đua" },
  { key: "xe-dap-nu", label: "Xe đạp nữ" }
];
var AGE_OPTS = [
  { key: "", label: "Tất cả độ tuổi" },
  { key: "2-4", label: "Từ 2–4 tuổi" },
  { key: "5-7", label: "Từ 5–7 tuổi" },
  { key: "8-11", label: "Từ 8–11 tuổi" },
  { key: "12-15", label: "Từ 12–15 tuổi" },
  { key: "16-18", label: "Từ 16–18 tuổi" },
  { key: "18+", label: "Trên 18 tuổi" }
];
var GENDER_OPTS = [
  { key: "", label: "Tất cả giới tính" },
  { key: "be-trai", label: "Bé trai" },
  { key: "be-gai", label: "Bé gái" },
  { key: "nam", label: "Nam" },
  { key: "nu", label: "Nữ" },
  { key: "unisex", label: "Unisex" }
];
function normVi(str) {
  return String(str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
}
function matchAgeGender(prod, ageKey, genderKey) {
  if (ageKey && (!Array.isArray(prod.age_groups) || !prod.age_groups.includes(ageKey))) return false;
  if (genderKey) {
    if (genderKey === "unisex") return prod.gender === "unisex";
    if (genderKey === "nam" || genderKey === "nu") return prod.gender === genderKey || prod.gender === "unisex";
    return prod.gender === genderKey;
  }
  return true;
}
function makeItemKey(id, color, size) { return [id, color || "", size || ""].join("|"); }

function AddProductModal({ open, onClose, products, onAddProduct }) {
  let [q, setQ] = (0, f.useState)("");
  let [cat, setCat] = (0, f.useState)("");
  let [brand, setBrand] = (0, f.useState)("");
  let [priceKey, setPriceKey] = (0, f.useState)("");
  let [ageKey, setAgeKey] = (0, f.useState)("");
  let [genderKey, setGenderKey] = (0, f.useState)("");
  let [wheelKey, setWheelKey] = (0, f.useState)("");
  let [qtyMap, setQtyMap] = (0, f.useState)({});
  let [addedMap, setAddedMap] = (0, f.useState)({});

  (0, f.useEffect)(() => {
    if (!open) return;
    let onEsc = ev => { if (ev.key === "Escape") onClose(); };
    document.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onEsc); document.body.style.overflow = ""; };
  }, [open, onClose]);

  let brandOpts = (0, f.useMemo)(() => {
    let s = new Set();
    products.forEach(p => p.brand && s.add(p.brand));
    return [...s].sort((a, b) => a.localeCompare(b, "vi"));
  }, [products]);

  let wheelOpts = (0, f.useMemo)(() => {
    let s = new Set();
    products.forEach(p => p.wheel_size && s.add(p.wheel_size));
    return [...s].sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
  }, [products]);

  let filtered = (0, f.useMemo)(() => {
    let nq = normVi(q);
    let pr = PRICE_RANGES.find(x => x.key === priceKey);
    return products.filter(prod => {
      if (nq) {
        let hay = normVi([prod.name, prod.brand, prod.slug, prod.id].filter(Boolean).join(" "));
        if (!hay.includes(nq)) return false;
      }
      if (cat && prod.category_slug !== cat) return false;
      if (brand && prod.brand !== brand) return false;
      if (wheelKey && prod.wheel_size !== wheelKey) return false;
      if (pr && pr.key && (prod.price < pr.min || prod.price >= pr.max)) return false;
      if (!matchAgeGender(prod, ageKey, genderKey)) return false;
      return true;
    });
  }, [products, q, cat, brand, priceKey, ageKey, genderKey, wheelKey]);

  let hasFilters = Boolean(q || cat || brand || priceKey || ageKey || genderKey || wheelKey);
  let clearFilters = () => { setQ(""); setCat(""); setBrand(""); setPriceKey(""); setAgeKey(""); setGenderKey(""); setWheelKey(""); };

  if (!open) return null;
  return (0, p.jsxs)("div", {
    className: "ck-modal-backdrop", role: "dialog", "aria-modal": "true", "aria-label": "Thêm sản phẩm vào đơn hàng", children: [
      (0, p.jsx)("div", { className: "ck-modal-scrim", onClick: onClose, "aria-hidden": "true" }),
      (0, p.jsxs)("div", {
        className: "ck-modal-panel", children: [
          (0, p.jsxs)("div", {
            className: "ck-modal-head", children: [
              (0, p.jsxs)("div", {
                children: [
                  (0, p.jsx)("h2", { className: "ck-modal-title", children: "Thêm sản phẩm vào đơn hàng" }),
                  (0, p.jsxs)("p", { className: "ck-modal-sub", children: ["Chọn sản phẩm cần mua thêm (", filtered.length, " xe phù hợp)"] })
                ]
              }),
              (0, p.jsx)("button", { type: "button", onClick: onClose, className: "ck-modal-close", "aria-label": "Đóng popup", children: (0, p.jsx)(closeIcon, { className: "h-5 w-5" }) })
            ]
          }),
          (0, p.jsxs)("div", {
            className: "ck-modal-filters", children: [
              (0, p.jsxs)("div", {
                className: "ck-modal-search-wrap", children: [
                  (0, p.jsx)(searchIcon, { className: "ck-modal-search-icon" }),
                  (0, p.jsx)("input", { type: "text", value: q, onChange: ev => setQ(ev.target.value), placeholder: "Tìm theo tên xe, thương hiệu hoặc mã sản phẩm...", className: "ck-modal-search-input" })
                ]
              }),
              (0, p.jsxs)("div", {
                className: "ck-modal-filter-grid", children: [
                  (0, p.jsx)("select", { value: cat, onChange: ev => setCat(ev.target.value), "aria-label": "Lọc danh mục", className: "fp-filter-select" + (cat ? " is-active" : ""), children: CAT_OPTS.map(o => (0, p.jsx)("option", { value: o.key, children: o.label }, o.key || "all")) }),
                  (0, p.jsx)("select", { value: brand, onChange: ev => setBrand(ev.target.value), "aria-label": "Lọc thương hiệu", className: "fp-filter-select" + (brand ? " is-active" : ""), children: [(0, p.jsx)("option", { value: "", children: "Tất cả thương hiệu" }, "all"), ...brandOpts.map(b => (0, p.jsx)("option", { value: b, children: b }, b))] }),
                  (0, p.jsx)("select", { value: priceKey, onChange: ev => setPriceKey(ev.target.value), "aria-label": "Lọc khoảng giá", className: "fp-filter-select" + (priceKey ? " is-active" : ""), children: PRICE_RANGES.map(o => (0, p.jsx)("option", { value: o.key, children: o.label }, o.key || "all")) }),
                  (0, p.jsx)("select", { value: ageKey, onChange: ev => setAgeKey(ev.target.value), "aria-label": "Lọc độ tuổi", className: "fp-filter-select" + (ageKey ? " is-active" : ""), children: AGE_OPTS.map(o => (0, p.jsx)("option", { value: o.key, children: o.label }, o.key || "all")) }),
                  (0, p.jsx)("select", { value: genderKey, onChange: ev => setGenderKey(ev.target.value), "aria-label": "Lọc giới tính", className: "fp-filter-select" + (genderKey ? " is-active" : ""), children: GENDER_OPTS.map(o => (0, p.jsx)("option", { value: o.key, children: o.label }, o.key || "all")) }),
                  (0, p.jsx)("select", { value: wheelKey, onChange: ev => setWheelKey(ev.target.value), "aria-label": "Lọc kích thước bánh", className: "fp-filter-select" + (wheelKey ? " is-active" : ""), children: [(0, p.jsx)("option", { value: "", children: "Tất cả cỡ bánh" }, "all"), ...wheelOpts.map(w => (0, p.jsx)("option", { value: w, children: w }, w))] }),
                  hasFilters ? (0, p.jsx)("button", { type: "button", onClick: clearFilters, className: "fp-clear-btn", children: "Xóa bộ lọc" }) : null
                ]
              })
            ]
          }),
          (0, p.jsx)("div", {
            className: "ck-modal-body", children: filtered.length === 0 ? (0, p.jsxs)("div", {
              className: "fp-empty-state", children: [
                (0, p.jsx)("p", { className: "fp-empty-title", children: "Không tìm thấy sản phẩm phù hợp" }),
                (0, p.jsx)("p", { className: "fp-empty-desc", children: "Thử từ khóa khác hoặc xóa bộ lọc để xem toàn bộ xe." }),
                hasFilters ? (0, p.jsx)("button", { type: "button", onClick: clearFilters, className: "fp-empty-btn", children: "Xóa bộ lọc" }) : null
              ]
            }) : (0, p.jsx)("div", {
              className: "ck-modal-grid", children: filtered.map(prod => {
                let qty = qtyMap[prod.id] || 1;
                let hasOrig = Boolean(prod.original_price && prod.original_price > prod.price);
                let spec = [prod.wheel_size, prod.suitable_height].filter(Boolean).join(" · ") || prod.summary || "";
                let outOfStock = prod.in_stock === false;
                let justAdded = Boolean(addedMap[prod.id]);
                return (0, p.jsxs)("div", {
                  className: "ck-modal-item", children: [
                    (0, p.jsx)("div", { className: "ck-modal-item-img", children: (0, p.jsx)(u, { src: prod.image, alt: prod.name, fittingType: "fit", className: "h-full w-full object-contain" }) }),
                    (0, p.jsxs)("div", {
                      className: "ck-modal-item-info", children: [
                        (0, p.jsxs)("div", { className: "fp-brand", children: [(0, p.jsx)("span", { className: "fp-brand-accent", "aria-hidden": "true" }), (0, p.jsx)("span", { children: prod.brand || "ROYAL BIKE" })] }),
                        (0, p.jsx)("p", { className: "ck-modal-item-name", children: prod.name }),
                        spec ? (0, p.jsx)("p", { className: "ck-modal-item-spec", children: spec }) : null,
                        (0, p.jsxs)("div", {
                          className: "ck-modal-item-price", children: [
                            hasOrig ? (0, p.jsx)("span", { className: "fp-price-orig", children: l(prod.original_price) }) : null,
                            (0, p.jsx)("span", { className: "ck-modal-sale", children: l(prod.price) })
                          ]
                        }),
                        (0, p.jsxs)("div", {
                          className: "ck-modal-item-actions", children: [
                            (0, p.jsxs)("div", {
                              className: "ck-qty-stepper", children: [
                                (0, p.jsx)("button", { type: "button", onClick: () => setQtyMap(m => ({ ...m, [prod.id]: Math.max(1, (m[prod.id] || 1) - 1) })), "aria-label": "Giảm số lượng", className: "ck-qty-btn", children: (0, p.jsx)(minusIcon, { className: "h-3.5 w-3.5" }) }),
                                (0, p.jsx)("span", { className: "ck-qty-val", children: qty }),
                                (0, p.jsx)("button", { type: "button", onClick: () => setQtyMap(m => ({ ...m, [prod.id]: (m[prod.id] || 1) + 1 })), "aria-label": "Tăng số lượng", className: "ck-qty-btn", children: (0, p.jsx)(plusIcon, { className: "h-3.5 w-3.5" }) })
                              ]
                            }),
                            (0, p.jsx)("button", { type: "button", disabled: outOfStock, onClick: () => { onAddProduct(prod, qty); setAddedMap(a => ({ ...a, [prod.id]: true })); setTimeout(() => setAddedMap(a => ({ ...a, [prod.id]: false })), 1400); }, className: "ck-modal-add-btn" + (justAdded ? " is-added" : ""), children: outOfStock ? "Hết hàng" : justAdded ? "Đã thêm ✓" : "THÊM VÀO ĐƠN HÀNG" })
                          ]
                        })
                      ]
                    })
                  ]
                }, prod.id);
              })
            })
          }),
          (0, p.jsxs)("div", {
            className: "ck-modal-foot", children: [
              (0, p.jsx)("span", { className: "text-[12.5px] text-muted-foreground", children: "Bạn có thể thêm liên tiếp nhiều xe trước khi đóng." }),
              (0, p.jsx)("button", { type: "button", onClick: onClose, className: "btn-brand h-10 px-6", children: "Xong" })
            ]
          })
        ]
      })
    ]
  });
}

function h() {
  let { cart: e, addToCart: addToCart, updateQty: updateQty, removeItem: removeItem, ready: ready } = c();
  let [g, _] = (0, f.useState)(() => {
    try { let raw = localStorage.getItem(FORM_KEY); if (raw) return { ...m, ...JSON.parse(raw) }; } catch { }
    return m;
  });
  let [selectedKeys, setSelectedKeys] = (0, f.useState)(() => {
    try { let raw = localStorage.getItem(SEL_KEY); if (raw) { let arr = JSON.parse(raw); if (Array.isArray(arr)) return arr; } } catch { }
    return null;
  });
  let [catalog, setCatalog] = (0, f.useState)([]);
  let [modalOpen, setModalOpen] = (0, f.useState)(false);
  let [v, y] = (0, f.useState)("");
  let [b, x] = (0, f.useState)(false);
  let [S, C] = (0, f.useState)(null);
  let seenKeysRef = (0, f.useRef)(new Set());
  let hydratedRef = (0, f.useRef)(false);

  (0, f.useEffect)(() => {
    try { localStorage.setItem(FORM_KEY, JSON.stringify(g)); } catch { }
  }, [g]);

  (0, f.useEffect)(() => {
    if (!ready) return;
    setSelectedKeys(prev => {
      let cartKeys = e.map(it => it.key);
      if (!hydratedRef.current) {
        hydratedRef.current = true;
        cartKeys.forEach(k => seenKeysRef.current.add(k));
        if (prev === null) return cartKeys;
        return prev.filter(k => cartKeys.includes(k));
      }
      if (prev === null) {
        cartKeys.forEach(k => seenKeysRef.current.add(k));
        return cartKeys;
      }
      let next = prev.filter(k => cartKeys.includes(k));
      cartKeys.forEach(k => {
        if (!seenKeysRef.current.has(k)) {
          seenKeysRef.current.add(k);
          if (!next.includes(k)) next.push(k);
        }
      });
      return next;
    });
  }, [e, ready]);

  (0, f.useEffect)(() => {
    if (selectedKeys !== null) {
      try { localStorage.setItem(SEL_KEY, JSON.stringify(selectedKeys)); } catch { }
    }
  }, [selectedKeys]);

  (0, f.useEffect)(() => {
    let alive = true;
    (async () => {
      try {
        let res = await fetch("/royal-bike/_serverFn/4d461487b2814af2206916845d8ea9907342806841805d8ff54fdf431cf170cc");
        if (res.ok) {
          let js = await res.json();
          let arr = js?.result || js;
          if (Array.isArray(arr) && arr.length) { if (alive) setCatalog(arr); return; }
        }
      } catch { }
      try {
        let res2 = await fetch("/data/products.json");
        if (res2.ok) {
          let arr2 = await res2.json();
          if (Array.isArray(arr2) && alive) setCatalog(arr2);
        }
      } catch { }
    })();
    return () => { alive = false; };
  }, []);

  let catalogMap = (0, f.useMemo)(() => {
    let map = new Map();
    catalog.forEach(p => { if (p.id) map.set(p.id, p); if (p.slug) map.set(p.slug, p); });
    return map;
  }, [catalog]);

  let activeKeys = selectedKeys === null ? e.map(it => it.key) : selectedKeys;
  let allSelected = e.length > 0 && e.every(it => activeKeys.includes(it.key));
  let selectedItems = e.filter(it => activeKeys.includes(it.key));

  let enrichedSelected = selectedItems.map(it => {
    let prod = catalogMap.get(it.id) || catalogMap.get(it.slug);
    let unitPrice = prod && prod.price > 0 ? prod.price : it.price;
    let origPrice = prod && prod.original_price > unitPrice ? prod.original_price : 0;
    return { ...it, unitPrice, origPrice, prod };
  });

  let selectedQtyTotal = enrichedSelected.reduce((sum, it) => sum + it.qty, 0);
  let subtotal = enrichedSelected.reduce((sum, it) => sum + (it.origPrice > it.unitPrice ? it.origPrice : it.unitPrice) * it.qty, 0);
  let totalDiscount = enrichedSelected.reduce((sum, it) => sum + (it.origPrice > it.unitPrice ? (it.origPrice - it.unitPrice) * it.qty : 0), 0);
  let finalTotal = enrichedSelected.reduce((sum, it) => sum + it.unitPrice * it.qty, 0);

  let w = field => ev => _(prev => ({ ...prev, [field]: ev.target.value }));
  let toggleKey = key => setSelectedKeys(prev => {
    let cur = prev === null ? e.map(it => it.key) : prev;
    return cur.includes(key) ? cur.filter(k => k !== key) : [...cur, key];
  });
  let toggleAll = () => setSelectedKeys(allSelected ? [] : e.map(it => it.key));

  let handleColorChange = (item, newColor) => {
    if (newColor === item.color) return;
    let prod = catalogMap.get(item.id) || catalogMap.get(item.slug) || item;
    let newKey = makeItemKey(item.id, newColor, item.size);
    addToCart(prod, { qty: item.qty, color: newColor, size: item.size });
    removeItem(item.key);
    setSelectedKeys(prev => {
      let cur = prev === null ? e.map(it => it.key) : prev;
      let wasChecked = cur.includes(item.key);
      let filtered = cur.filter(k => k !== item.key);
      if (wasChecked && !filtered.includes(newKey)) filtered.push(newKey);
      return filtered;
    });
  };

  let handleAddFromModal = (prod, qty) => {
    let color = prod.colors?.[0] || "";
    let key = makeItemKey(prod.id, color, "");
    seenKeysRef.current.add(key);
    addToCart(prod, { qty, color });
    setSelectedKeys(prev => {
      let cur = prev === null ? e.map(it => it.key) : prev;
      return cur.includes(key) ? cur : [...cur, key];
    });
  };

  let handleOrderSubmit = async ev => {
    if (ev) ev.preventDefault();
    if (b) return;
    y("");
    if (selectedItems.length === 0) return y("Vui lòng tích chọn ít nhất 1 sản phẩm để đặt hàng.");
    if (g.customer_name.trim().length < 2) return y("Vui lòng nhập họ và tên người nhận.");
    if (!/^[0-9+\s.-]{8,20}$/.test(g.phone.trim())) return y("Số điện thoại chưa hợp lệ.");
    if (g.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g.email.trim())) return y("Địa chỉ email chưa đúng định dạng.");
    if (g.address.trim().length < 5) return y("Vui lòng nhập địa chỉ nhận hàng.");
    let oos = enrichedSelected.find(it => it.prod && it.prod.in_stock === false);
    if (oos) return y("Sản phẩm \"" + oos.name + "\" hiện đang hết hàng, vui lòng bỏ chọn hoặc xóa khỏi đơn.");

    x(true);
    try {
      let res = await s({
        data: {
          customer_name: g.customer_name.trim(),
          phone: g.phone.trim(),
          email: g.email.trim(),
          address: g.address.trim(),
          note: g.note.trim(),
          payment_method: g.payment_method,
          items: enrichedSelected.map(it => ({ slug: it.slug, qty: it.qty, color: it.color, size: it.size, unit_price: it.unitPrice }))
        }
      });
      C({ code: res?.code || ("RB-" + Date.now().toString().slice(-6)), items: enrichedSelected, total: finalTotal });
      selectedItems.forEach(it => removeItem(it.key));
      setSelectedKeys([]);
    } catch (err) {
      y(err?.message || "Chưa gửi được đơn hàng. Vui lòng thử lại.");
    } finally {
      x(false);
    }
  };

  if (S) {
    return (0, p.jsx)("div", {
      className: "ck-page-bg py-10 sm:py-12", children: (0, p.jsx)("div", {
        className: "wrap", children: (0, p.jsxs)("div", {
          className: "mx-auto max-w-lg rounded-2xl border border-border bg-white p-6 text-center shadow-sm sm:p-8", children: [
            (0, p.jsx)("span", { className: "mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#EAF7EE] text-[#1F7A3F]", children: (0, p.jsx)(i, { className: "h-7 w-7" }) }),
            (0, p.jsx)("h1", { className: "mt-4 text-[22px] font-extrabold", children: "Đã ghi nhận đơn hàng demo" }),
            (0, p.jsxs)("p", { className: "mt-2 text-[13.5px] leading-relaxed text-muted-foreground", children: ["Mã đơn của bạn là ", (0, p.jsx)("strong", { className: "text-foreground", children: S.code }), ". ROYAL BIKE sẽ liên hệ xác nhận trước khi giao xe."] }),
            (0, p.jsxs)("p", { className: "mt-1 text-[13px] font-semibold text-primary", children: ["Tổng tiền đơn hàng: ", l(S.total)] }),
            (0, p.jsx)("p", { className: "mt-2 text-[12px] text-muted-foreground", children: "Đơn hàng minh họa trên môi trường demo, chưa phát sinh thanh toán thật. Các sản phẩm chưa chọn vẫn được giữ nguyên trong giỏ hàng." }),
            (0, p.jsxs)("div", {
              className: "mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center", children: [
                (0, p.jsx)(r, { to: "/san-pham", className: "btn-brand", children: "Tiếp tục chọn xe" }),
                (0, p.jsx)(r, { to: "/", className: "btn-outline", children: "Về trang chủ" })
              ]
            })
          ]
        })
      })
    });
  }

  return (0, p.jsxs)("div", {
    className: "ck-page-bg", children: [
      (0, p.jsxs)("div", {
        className: "wrap py-6 sm:py-8", children: [
          (0, p.jsx)(d, { items: [{ label: "Giỏ hàng", to: "/gio-hang" }, { label: "Thanh toán" }] }),
          (0, p.jsxs)("div", {
            className: "mt-2 flex flex-wrap items-end justify-between gap-2", children: [
              (0, p.jsxs)("div", {
                children: [
                  (0, p.jsx)("h1", { className: "text-[24px] font-extrabold uppercase leading-tight text-foreground sm:text-[32px]", children: "Thanh toán đơn hàng" }),
                  (0, p.jsx)("p", { className: "mt-1 text-[13.5px] text-muted-foreground", children: "Chọn sản phẩm muốn đặt mua, điều chỉnh số lượng và xác nhận thông tin nhận hàng." })
                ]
              })
            ]
          }),
          !ready ? (0, p.jsx)("div", { className: "mt-6 h-44 animate-pulse rounded-2xl border border-border bg-white/80" }) : (0, p.jsxs)("form", {
            id: "checkout-order-form", onSubmit: handleOrderSubmit, className: "ck-layout mt-5", children: [
              (0, p.jsxs)("div", {
                className: "ck-left-col", children: [
                  (0, p.jsxs)("section", {
                    className: "ck-card", children: [
                      (0, p.jsxs)("div", {
                        className: "ck-card-head", children: [
                          (0, p.jsxs)("div", {
                            className: "flex items-center gap-2", children: [
                              (0, p.jsx)("span", { className: "ck-step-badge", children: "01" }),
                              (0, p.jsxs)("h2", { className: "ck-card-title", children: ["Sản phẩm đặt hàng (", e.length, ")"] })
                            ]
                          }),
                          (0, p.jsxs)("button", {
                            type: "button", onClick: () => setModalOpen(true), className: "ck-add-prod-btn", children: [
                              (0, p.jsx)(plusIcon, { className: "h-4 w-4" }),
                              (0, p.jsx)("span", { children: "THÊM SẢN PHẨM" })
                            ]
                          })
                        ]
                      }),
                      e.length === 0 ? (0, p.jsxs)("div", {
                        className: "ck-empty-cart", children: [
                          (0, p.jsx)("p", { className: "text-[15px] font-bold text-foreground", children: "Chưa có sản phẩm nào trong đơn hàng" }),
                          (0, p.jsx)("p", { className: "mt-1 text-[13px] text-muted-foreground", children: "Nhấn nút \"+ THÊM SẢN PHẨM\" để chọn xe trực tiếp tại đây." }),
                          (0, p.jsxs)("button", { type: "button", onClick: () => setModalOpen(true), className: "btn-brand mt-4", children: [(0, p.jsx)(plusIcon, { className: "h-4 w-4" }), "+ THÊM SẢN PHẨM"] })
                        ]
                      }) : (0, p.jsxs)(p.Fragment, {
                        children: [
                          (0, p.jsxs)("div", {
                            className: "ck-select-all-bar", children: [
                              (0, p.jsxs)("label", {
                                className: "ck-checkbox-label", children: [
                                  (0, p.jsx)("input", { type: "checkbox", checked: allSelected, onChange: toggleAll, className: "ck-checkbox" }),
                                  (0, p.jsxs)("span", { className: "font-semibold text-foreground", children: [allSelected ? "Bỏ chọn tất cả" : "Chọn tất cả", " (", selectedItems.length, "/", e.length, " sản phẩm)"] })
                                ]
                              })
                            ]
                          }),
                          (0, p.jsx)("div", {
                            className: "ck-item-list", children: e.map(item => {
                              let checked = activeKeys.includes(item.key);
                              let prod = catalogMap.get(item.id) || catalogMap.get(item.slug);
                              let unitPrice = prod && prod.price > 0 ? prod.price : item.price;
                              let lineTotal = unitPrice * item.qty;
                              let colors = prod?.colors || [];
                              return (0, p.jsxs)("div", {
                                className: "ck-item-row" + (checked ? " is-checked" : ""), children: [
                                  (0, p.jsx)("input", { type: "checkbox", checked, onChange: () => toggleKey(item.key), "aria-label": "Chọn " + item.name, className: "ck-checkbox mt-1" }),
                                  (0, p.jsx)(r, { to: "/san-pham/$slug", params: { slug: item.slug }, className: "ck-item-thumb", children: (0, p.jsx)(u, { src: item.image, alt: item.name, fittingType: "fit", className: "h-full w-full object-contain" }) }),
                                  (0, p.jsxs)("div", {
                                    className: "ck-item-main", children: [
                                      (0, p.jsxs)("div", {
                                        className: "flex items-start justify-between gap-2", children: [
                                          (0, p.jsxs)("div", {
                                            className: "min-w-0", children: [
                                              prod?.brand ? (0, p.jsx)("p", { className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground", children: prod.brand }) : null,
                                              (0, p.jsx)(r, { to: "/san-pham/$slug", params: { slug: item.slug }, className: "ck-item-name", children: item.name })
                                            ]
                                          }),
                                          (0, p.jsx)("button", { type: "button", onClick: () => removeItem(item.key), "aria-label": "Xóa " + item.name, className: "ck-remove-btn", title: "Xóa sản phẩm", children: (0, p.jsx)(trashIcon, { className: "h-4 w-4" }) })
                                        ]
                                      }),
                                      colors.length > 0 ? (0, p.jsxs)("div", {
                                        className: "mt-2 flex flex-wrap items-center gap-2", children: [
                                          (0, p.jsx)("span", { className: "text-[11.5px] text-muted-foreground", children: "Màu sắc:" }),
                                          (0, p.jsx)("select", { value: item.color || colors[0] || "", onChange: ev => handleColorChange(item, ev.target.value), "aria-label": "Chọn màu cho " + item.name, className: "ck-color-select", children: colors.map(col => (0, p.jsx)("option", { value: col, children: col }, col)) })
                                        ]
                                      }) : item.color ? (0, p.jsxs)("p", { className: "mt-1 text-[12px] text-muted-foreground", children: ["Màu: ", item.color] }) : null,
                                      (0, p.jsxs)("div", {
                                        className: "ck-item-bottom", children: [
                                          (0, p.jsxs)("div", {
                                            className: "ck-qty-stepper", children: [
                                              (0, p.jsx)("button", { type: "button", onClick: () => item.qty > 1 && updateQty(item.key, item.qty - 1), disabled: item.qty <= 1, "aria-label": "Giảm số lượng", className: "ck-qty-btn", children: (0, p.jsx)(minusIcon, { className: "h-3.5 w-3.5" }) }),
                                              (0, p.jsx)("span", { className: "ck-qty-val", children: item.qty }),
                                              (0, p.jsx)("button", { type: "button", onClick: () => updateQty(item.key, item.qty + 1), "aria-label": "Tăng số lượng", className: "ck-qty-btn", children: (0, p.jsx)(plusIcon, { className: "h-3.5 w-3.5" }) })
                                            ]
                                          }),
                                          (0, p.jsxs)("div", {
                                            className: "text-right", children: [
                                              (0, p.jsxs)("p", { className: "text-[11.5px] text-muted-foreground", children: ["Đơn giá: ", l(unitPrice)] }),
                                              (0, p.jsx)("p", { className: "ck-item-subtotal", children: l(lineTotal) })
                                            ]
                                          })
                                        ]
                                      })
                                    ]
                                  })
                                ]
                              }, item.key);
                            })
                          })
                        ]
                      })
                    ]
                  }),
                  (0, p.jsxs)("section", {
                    className: "ck-card", children: [
                      (0, p.jsxs)("div", {
                        className: "ck-card-head", children: [
                          (0, p.jsxs)("div", {
                            className: "flex items-center gap-2", children: [
                              (0, p.jsx)("span", { className: "ck-step-badge", children: "02" }),
                              (0, p.jsx)("h2", { className: "ck-card-title", children: "Thông tin nhận hàng" })
                            ]
                          })
                        ]
                      }),
                      (0, p.jsxs)("div", {
                        className: "space-y-3", children: [
                          (0, p.jsxs)("div", {
                            className: "grid gap-3 sm:grid-cols-2", children: [
                              (0, p.jsxs)("label", {
                                className: "block", children: [
                                  (0, p.jsx)("span", { className: "mb-1.5 block text-[12px] font-semibold", children: "Họ và tên người nhận *" }),
                                  (0, p.jsx)("input", { value: g.customer_name, onChange: w("customer_name"), className: "field", placeholder: "Nguyễn Văn A" })
                                ]
                              }),
                              (0, p.jsxs)("label", {
                                className: "block", children: [
                                  (0, p.jsx)("span", { className: "mb-1.5 block text-[12px] font-semibold", children: "Số điện thoại *" }),
                                  (0, p.jsx)("input", { value: g.phone, onChange: w("phone"), className: "field", placeholder: "09xx xxx xxx", inputMode: "tel" })
                                ]
                              })
                            ]
                          }),
                          (0, p.jsxs)("label", {
                            className: "block", children: [
                              (0, p.jsx)("span", { className: "mb-1.5 block text-[12px] font-semibold", children: "Email (không bắt buộc)" }),
                              (0, p.jsx)("input", { type: "email", value: g.email, onChange: w("email"), className: "field", placeholder: "email@example.com" })
                            ]
                          }),
                          (0, p.jsxs)("label", {
                            className: "block", children: [
                              (0, p.jsx)("span", { className: "mb-1.5 block text-[12px] font-semibold", children: "Địa chỉ nhận hàng *" }),
                              (0, p.jsx)("input", { value: g.address, onChange: w("address"), className: "field", placeholder: "Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành" })
                            ]
                          }),
                          (0, p.jsxs)("label", {
                            className: "block", children: [
                              (0, p.jsx)("span", { className: "mb-1.5 block text-[12px] font-semibold", children: "Ghi chú đơn hàng" }),
                              (0, p.jsx)("textarea", { value: g.note, onChange: w("note"), rows: 3, className: "w-full rounded-lg border border-border bg-white px-3 py-2 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15", placeholder: "Ví dụ: giao ngoài giờ hành chính, lắp sẵn trước khi giao..." })
                            ]
                          })
                        ]
                      })
                    ]
                  })
                ]
              }),
              (0, p.jsx)("aside", {
                className: "ck-right-col", children: (0, p.jsxs)("div", {
                  className: "ck-sticky-stack", children: [
                    (0, p.jsxs)("section", {
                      className: "ck-card", children: [
                        (0, p.jsxs)("div", {
                          className: "ck-card-head", children: [
                            (0, p.jsxs)("div", {
                              className: "flex items-center gap-2", children: [
                                (0, p.jsx)("span", { className: "ck-step-badge", children: "03" }),
                                (0, p.jsx)("h2", { className: "ck-card-title", children: "Hình thức thanh toán" })
                              ]
                            })
                          ]
                        }),
                        (0, p.jsxs)("div", {
                          className: "space-y-2.5", children: [
                            (0, p.jsxs)("label", {
                              className: "ck-pay-option" + (g.payment_method === "cod" ? " is-active" : ""), children: [
                                (0, p.jsx)("input", { type: "radio", name: "payment", value: "cod", checked: g.payment_method === "cod", onChange: w("payment_method"), className: "mt-0.5 accent-[#E60012]" }),
                                (0, p.jsxs)("span", {
                                  children: [
                                    (0, p.jsx)("strong", { className: "block text-[13px] text-foreground", children: "Đặt hàng, nhân viên liên hệ xác nhận" }),
                                    (0, p.jsx)("span", { className: "text-[12px] text-muted-foreground", children: "Xác nhận qua điện thoại trước khi giao xe." })
                                  ]
                                })
                              ]
                            }),
                            (0, p.jsxs)("label", {
                              className: "ck-pay-option" + (g.payment_method === "transfer" ? " is-active" : ""), children: [
                                (0, p.jsx)("input", { type: "radio", name: "payment", value: "transfer", checked: g.payment_method === "transfer", onChange: w("payment_method"), className: "mt-0.5 accent-[#E60012]" }),
                                (0, p.jsxs)("span", {
                                  children: [
                                    (0, p.jsx)("strong", { className: "block text-[13px] text-foreground", children: "Chuyển khoản sau khi xác nhận" }),
                                    (0, p.jsx)("span", { className: "text-[12px] text-muted-foreground", children: "Thông tin tài khoản sẽ được gửi khi nhân viên gọi xác nhận." })
                                  ]
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    (0, p.jsxs)("section", {
                      className: "ck-card", children: [
                        (0, p.jsxs)("div", {
                          className: "ck-card-head", children: [
                            (0, p.jsxs)("div", {
                              className: "flex items-center gap-2", children: [
                                (0, p.jsx)("span", { className: "ck-step-badge", children: "04" }),
                                (0, p.jsx)("h2", { className: "ck-card-title", children: "Tóm tắt đơn hàng" })
                              ]
                            })
                          ]
                        }),
                        (0, p.jsxs)("div", {
                          className: "space-y-2.5 text-[13px]", children: [
                            (0, p.jsxs)("div", { className: "flex justify-between", children: [(0, p.jsx)("span", { className: "text-muted-foreground", children: "Sản phẩm đã chọn" }), (0, p.jsxs)("strong", { children: [selectedItems.length, " mẫu (", selectedQtyTotal, " xe)"] })] }),
                            (0, p.jsxs)("div", { className: "flex justify-between", children: [(0, p.jsx)("span", { className: "text-muted-foreground", children: "Tạm tính" }), (0, p.jsx)("span", { className: "font-semibold", children: l(subtotal) })] }),
                            totalDiscount > 0 ? (0, p.jsxs)("div", { className: "flex justify-between text-[#1F7A3F]", children: [(0, p.jsx)("span", { children: "Giảm giá" }), (0, p.jsxs)("span", { className: "font-semibold", children: ["-", l(totalDiscount)] })] }) : null,
                            (0, p.jsxs)("div", { className: "flex justify-between", children: [(0, p.jsx)("span", { className: "text-muted-foreground", children: "Phí vận chuyển" }), (0, p.jsx)("span", { className: "font-medium text-foreground", children: "Nhân viên sẽ xác nhận" })] }),
                            (0, p.jsxs)("div", {
                              className: "flex items-baseline justify-between border-t border-border pt-3", children: [
                                (0, p.jsx)("span", { className: "text-[14px] font-bold text-foreground", children: "Tổng tiền thanh toán" }),
                                (0, p.jsx)("span", { className: "ck-grand-total", children: l(finalTotal) })
                              ]
                            })
                          ]
                        }),
                        v ? (0, p.jsx)("p", { className: "mt-3 rounded-lg bg-primary/10 px-3 py-2 text-[12.5px] font-semibold text-primary", children: v }) : null,
                        (0, p.jsxs)("button", { type: "submit", disabled: b, className: "ck-submit-btn mt-4", children: [b ? (0, p.jsx)(a, { className: "h-4 w-4 animate-spin" }) : null, b ? "Đang xử lý đơn hàng..." : "XÁC NHẬN ĐẶT HÀNG"] }),
                        (0, p.jsxs)("p", {
                          className: "mt-2.5 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-muted-foreground", children: [
                            (0, p.jsx)(o, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" }),
                            "Thông tin của bạn chỉ dùng để liên hệ xác nhận đơn hàng (môi trường demo)."
                          ]
                        })
                      ]
                    })
                  ]
                })
              })
            ]
          })
        ]
      }),
      ready ? (0, p.jsx)("div", {
        className: "checkout-mobile-sticky lg:hidden", children: (0, p.jsxs)("div", {
          className: "wrap flex items-center justify-between gap-3 py-2.5", children: [
            (0, p.jsxs)("div", {
              className: "min-w-0", children: [
                (0, p.jsxs)("p", { className: "text-[11px] text-muted-foreground", children: ["Tổng thanh toán (", selectedQtyTotal, " xe)"] }),
                (0, p.jsx)("p", { className: "truncate text-[18px] font-black text-[#E60012]", children: l(finalTotal) })
              ]
            }),
            (0, p.jsx)("button", { type: "button", disabled: b, onClick: () => handleOrderSubmit(), className: "ck-mobile-submit-btn", children: b ? "Đang xử lý..." : "XÁC NHẬN ĐẶT HÀNG" })
          ]
        })
      }) : null,
      (0, p.jsx)(AddProductModal, { open: modalOpen, onClose: () => setModalOpen(false), products: catalog, onAddProduct: handleAddFromModal })
    ]
  });
}
export { h as component };
