import{a as e,n as t,t as n}from"./jsx-runtime-BiX_BIZ9.js";import{n as r,r as i,t as a}from"./link-Bh8fCMLz.js";import{t as o}from"./heart-BUV2CEBb.js";import{t as s}from"./mail-DSilr_vN.js";import{t as c}from"./map-pin-CT34vyCG.js";import{t as l}from"./phone-D4VQpuZl.js";import{t as u}from"./search-F7MXktEA.js";import{t as d}from"./shopping-bag-SFP0CRM4.js";import{t as f}from"./x-DaE0dMbp.js";import{F as p,I as m,P as h,S as g,b as _,h as v,x as y}from"./index-v25.js";import{r as b}from"./format-CLku4pkV.js";import{a as x,c as S,l as C,n as w,s as T,t as E}from"./SiteSettingsContext-QmhEw17q.js";import{i as D,r as O,t as k}from"./categorySections-aqvG8Vzy.js";import{n as A,t as j}from"./BuyNowContext-BUqwuE9Y.js";function M(e){let t=i({warn:e?.router===void 0}),n=e?.router||t;return r(n.stores.__store,m(e,n))}var N=_(`ChevronDown`,[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]),P=_(`Menu`,[[`line`,{x1:`4`,x2:`20`,y1:`12`,y2:`12`,key:`1e0a9i`}],[`line`,{x1:`4`,x2:`20`,y1:`6`,y2:`6`,key:`1owob3`}],[`line`,{x1:`4`,x2:`20`,y1:`18`,y2:`18`,key:`yk5zj1`}]]),F=_(`ShoppingCart`,[[`circle`,{cx:`8`,cy:`21`,r:`1`,key:`jimo8o`}],[`circle`,{cx:`19`,cy:`21`,r:`1`,key:`13723u`}],[`path`,{d:`M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12`,key:`9zh506`}]]),I=_(`User`,[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]),L=e(t(),1),R=n();
var MENU_ICONS = {
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  bike: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
  school: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  venus: '<path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/><path d="M12 15v7"/><path d="M9 19h6"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
};

function renderMIcon(name, cls) {
  var c = cls || 'h-5 w-5 text-[#E60012] shrink-0';
  return (0, R.jsx)('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.9',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: c,
    dangerouslySetInnerHTML: { __html: MENU_ICONS[name] || '' }
  });
}

var ACCORDION_CATS = [
  {
    id: 'the-thao',
    title: 'Xe đạp thể thao',
    icon: 'bike',
    subItems: [
      { label: 'Tất cả xe thể thao', to: '/xe-dap-the-thao' },
      { label: 'Xe đạp địa hình (MTB)', to: '/xe-dap-dia-hinh' },
      { label: 'Xe đạp đua (Road)', to: '/xe-dap-dua' }
    ]
  },
  {
    id: 'hoc-sinh',
    title: 'Xe đạp học sinh',
    icon: 'school',
    subItems: [
      { label: 'Tất cả xe học sinh', to: '/xe-dap-hoc-sinh' },
      { label: 'Học sinh cấp 1', to: '/xe-dap-hoc-sinh' },
      { label: 'Học sinh cấp 2', to: '/xe-dap-hoc-sinh' },
      { label: 'Học sinh cấp 3', to: '/xe-dap-hoc-sinh' }
    ]
  },
  {
    id: 'tre-em',
    title: 'Xe đạp trẻ em',
    icon: 'bike',
    subItems: [
      { label: 'Tất cả xe trẻ em', to: '/xe-dap-tre-em' },
      { label: 'Xe cho bé 2 – 5 tuổi', to: '/xe-dap-tre-em' },
      { label: 'Xe cho bé 6 – 10 tuổi', to: '/xe-dap-tre-em' },
      { label: 'Xe cho bé trên 10 tuổi', to: '/xe-dap-tre-em' }
    ]
  },
  {
    id: 'nu',
    title: 'Xe đạp nữ',
    icon: 'venus',
    subItems: [
      { label: 'Tất cả xe đạp nữ', to: '/xe-dap-nu' },
      { label: 'Xe đạp mini', to: '/xe-dap-nu' },
      { label: 'Xe đạp đi phố', to: '/xe-dap-nu' },
      { label: 'Xe đạp có giỏ', to: '/xe-dap-nu' }
    ]
  }
];

var BOTTOM_NAV = [
  { label: 'Thương hiệu', to: '/thuong-hieu', icon: 'tag' },
  { label: 'Tin tức', to: '/tin-tuc', icon: 'newspaper' },
  { label: 'Liên hệ', to: '/lien-he', icon: 'phone' },
  { label: 'So sánh xe', to: '/so-sanh', icon: 'scale' },
  { label: 'Sản phẩm yêu thích', to: '/yeu-thich', icon: 'heart' },
  { label: 'Tài khoản / Đăng nhập', to: '/quan-tri', icon: 'user' }
];

function z({open: e, onClose: t}) {
  let [openAcc, setOpenAcc] = (0, L.useState)(null);
  let n = w().hotline || '0975 555 003', r = n.replace(/\s/g, '');

  (0, L.useEffect)(() => {
    if (!e) return;
    let handler = ev => { ev.key === 'Escape' && t(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [e, t]);

  if (!e) return null;

  return (0, R.jsxs)('div', {
    className: 'fixed inset-0 z-50 lg:hidden',
    children: [
      (0, R.jsx)('div', {
        className: 'mobile-drawer-overlay',
        onClick: t,
        'aria-hidden': 'true'
      }),
      (0, R.jsxs)('div', {
        className: 'mobile-drawer-panel',
        children: [
          (0, R.jsxs)('div', {
            className: 'mobile-menu-header',
            children: [
              (0, R.jsx)(a, {
                to: '/',
                onClick: t,
                className: 'flex items-center',
                'aria-label': 'ROYAL BIKE – Trang chủ',
                children: (0, R.jsx)(B, { className: 'h-7 sm:h-8' })
              }),
              (0, R.jsx)('button', {
                type: 'button',
                onClick: t,
                className: 'grid h-10 w-10 place-items-center rounded-lg text-foreground hover:bg-muted/80 transition-colors',
                'aria-label': 'Đóng menu',
                children: (0, R.jsx)(f, { className: 'h-5 w-5 text-gray-700' })
              })
            ]
          }),
          (0, R.jsxs)('div', {
            className: 'mobile-menu-body',
            children: [
              (0, R.jsxs)(a, {
                to: '/',
                onClick: t,
                className: 'mobile-nav-link',
                children: [
                  renderMIcon('home'),
                  (0, R.jsx)('span', { children: 'Trang chủ' })
                ]
              }),
              (0, R.jsxs)(a, {
                to: '/san-pham',
                onClick: t,
                className: 'mobile-nav-link',
                children: [
                  renderMIcon('grid'),
                  (0, R.jsx)('span', { children: 'Tất cả sản phẩm' })
                ]
              }),
              (0, R.jsxs)('a', {
                href: `tel:${r}`,
                className: 'mobile-hotline-pill',
                children: [
                  renderMIcon('phone', 'h-4 w-4 text-[#E60012] shrink-0'),
                  (0, R.jsxs)('span', { children: ['Hotline: ', n] })
                ]
              }),

              (0, R.jsx)('p', {
                className: 'mobile-section-heading',
                children: 'DANH MỤC SẢN PHẨM'
              }),
              (0, R.jsx)('div', {
                className: 'mobile-accordion-group',
                children: ACCORDION_CATS.map(cat => {
                  let isOpen = openAcc === cat.id;
                  return (0, R.jsxs)('div', {
                    className: 'mobile-accordion-row',
                    children: [
                      (0, R.jsxs)('button', {
                        type: 'button',
                        onClick: () => setOpenAcc(isOpen ? null : cat.id),
                        className: isOpen ? 'mobile-accordion-btn is-active' : 'mobile-accordion-btn',
                        children: [
                          (0, R.jsxs)('div', {
                            className: 'flex items-center gap-3.5',
                            children: [
                              renderMIcon(cat.icon, 'h-5 w-5 text-[#E60012] shrink-0'),
                              (0, R.jsx)('span', { children: cat.title })
                            ]
                          }),
                          (0, R.jsx)('svg', {
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            stroke: 'currentColor',
                            strokeWidth: '2.4',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            className: isOpen ? 'mobile-chevron-icon is-open' : 'mobile-chevron-icon',
                            children: (0, R.jsx)('path', { d: 'm6 9 6 6 6-6' })
                          })
                        ]
                      }),
                      isOpen ? (0, R.jsx)('div', {
                        className: 'mobile-accordion-panel',
                        children: cat.subItems.map(sub => (0, R.jsxs)(a, {
                          to: sub.to,
                          onClick: t,
                          className: 'mobile-sub-link',
                          children: [
                            (0, R.jsx)('span', { className: 'mobile-sub-dot' }),
                            (0, R.jsx)('span', { children: sub.label })
                          ]
                        }, sub.label))
                      }) : null
                    ]
                  }, cat.id);
                })
              }),

              (0, R.jsx)('div', { className: 'mobile-menu-divider' }),
              (0, R.jsx)('div', {
                className: 'space-y-0.5',
                children: BOTTOM_NAV.map(item => (0, R.jsxs)(a, {
                  to: item.to,
                  onClick: t,
                  className: 'mobile-nav-link',
                  children: [
                    renderMIcon(item.icon),
                    (0, R.jsx)('span', { children: item.label })
                  ]
                }, item.label))
              })
            ]
          })
        ]
      })
    ]
  });
}
function B({src:e=x.logo,className:t=`h-9`,alt:n=`ROYAL BIKE`}){return e&&e!==x.logo?(0,R.jsx)(`img`,{src:e,alt:n,className:`${t} w-auto object-contain`}):(0,R.jsx)(`span`,{className:`relative block shrink-0 overflow-hidden ${t}`,style:{aspectRatio:`1260 / 238`},children:(0,R.jsx)(`img`,{src:e||x.logo,alt:n,className:`absolute max-w-none`,style:{width:`114.94%`,left:`-8.49%`,height:`456.4%`,top:`-184.9%`}})})}function V(){let e=w(),{cartCount:t}=y(),{products:n=[]}=D(),{isAuthenticated:r}=g(),i=p(),s=e.hotline||``,c=s.replace(/\s/g,``),[m,h]=(0,L.useState)(``),[_,v]=(0,L.useState)(!1),[x,T]=(0,L.useState)(!1),E=m.trim().toLowerCase(),O=E.length>=2?n.filter(e=>`${e.name} ${e.brand}`.toLowerCase().includes(E)).slice(0,6):[],k=e=>{e.preventDefault();let t=m.trim();t&&(v(!1),T(!1),i({to:`/tim-kiem`,search:{q:t}}))};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`hidden bg-muted text-[12.5px] text-muted-foreground lg:block`,children:(0,R.jsxs)(`div`,{className:`wrap flex h-9 items-center justify-between`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,R.jsx)(`span`,{children:`Tư vấn chọn xe theo nhu cầu`}),(0,R.jsx)(`span`,{className:`h-3 w-px bg-border`}),(0,R.jsx)(`span`,{children:`Đa dạng dòng xe`}),(0,R.jsx)(`span`,{className:`h-3 w-px bg-border`}),(0,R.jsx)(`span`,{children:`Hỗ trợ mua hàng trực tuyến`})]}),(0,R.jsxs)(`div`,{className:`flex items-center gap-5`,children:[(0,R.jsxs)(`a`,{href:`tel:${c}`,className:`flex items-center gap-1.5 font-bold text-foreground transition-colors hover:text-primary`,children:[(0,R.jsx)(l,{className:`h-3.5 w-3.5 text-primary`}),`Hotline: `,s]}),(0,R.jsx)(`span`,{className:`h-3 w-px bg-border`}),(0,R.jsx)(a,{to:`/lien-he`,className:`transition-colors hover:text-primary`,children:`Hệ thống cửa hàng`}),(0,R.jsx)(a,{to:`/tin-tuc`,className:`transition-colors hover:text-primary`,children:`Tin tức`}),(0,R.jsx)(a,{to:`/lien-he`,className:`transition-colors hover:text-primary`,children:`Liên hệ`})]})]})}),(0,R.jsxs)(`header`,{className:`sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur`,children:[(0,R.jsxs)(`div`,{className:`wrap flex h-[68px] items-center gap-2 sm:gap-4 lg:h-[84px] lg:gap-8`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>v(!0),className:`grid h-10 w-10 place-items-center rounded-lg text-foreground transition hover:bg-muted lg:hidden`,"aria-label":`Mở menu`,children:(0,R.jsx)(P,{className:`h-5 w-5`})}),(0,R.jsx)(a,{to:`/`,className:`flex shrink-0 items-center`,"aria-label":`ROYAL BIKE – Trang chủ`,children:(0,R.jsx)(B,{src:e.logo,className:`h-6 sm:h-7 lg:h-9`})}),(0,R.jsxs)(`form`,{onSubmit:k,className:`relative hidden flex-1 items-center lg:flex lg:max-w-[560px]`,children:[(0,R.jsxs)(`div`,{className:`relative flex w-full items-center`,children:[(0,R.jsx)(`input`,{value:m,onChange:e=>h(e.target.value),placeholder:`Tìm kiếm xe đạp, thương hiệu, mẫu xe...`,className:`h-11 w-full rounded-full border border-border bg-muted/60 pl-4 pr-28 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15`,"aria-label":`Tìm kiếm sản phẩm`}),(0,R.jsx)(`button`,{type:`submit`,className:`absolute right-1 grid h-9 w-9 place-items-center rounded-full bg-primary text-white transition hover:bg-[#C6000B]`,"aria-label":`Tìm kiếm`,children:(0,R.jsx)(u,{className:`h-4 w-4`})})]}),O.length>0?(0,R.jsxs)(`div`,{className:`absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-xl border border-border bg-white shadow-xl`,children:[O.map(e=>(0,R.jsxs)(a,{to:`/san-pham/$slug`,params:{slug:e.slug},onClick:()=>h(``),className:`flex items-center gap-3 px-3 py-2 transition-colors hover:bg-muted`,children:[(0,R.jsx)(`span`,{className:`h-9 w-9 shrink-0 overflow-hidden rounded border border-border bg-white p-0.5`,children:(0,R.jsx)(`img`,{src:e.image,alt:``,className:`h-full w-full object-contain`})}),(0,R.jsxs)(`span`,{className:`min-w-0 flex-1`,children:[(0,R.jsx)(`span`,{className:`block truncate text-[12.5px] font-semibold`,children:e.name}),(0,R.jsx)(`span`,{className:`block text-[11px] text-muted-foreground`,children:e.brand})]}),(0,R.jsx)(`span`,{className:`shrink-0 text-[12px] font-bold text-primary`,children:b(e.price)})]},e.id)),(0,R.jsxs)(`button`,{type:`button`,onClick:k,className:`block w-full border-t border-border px-3 py-2 text-left text-[12px] font-semibold text-primary hover:bg-muted`,children:[`Xem tất cả kết quả cho “`,m.trim(),`”`]})]}):null]}),(0,R.jsxs)(`div`,{className:`ml-auto flex items-center gap-1 sm:gap-2`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>T(e=>!e),className:`grid h-10 w-10 place-items-center rounded-lg text-foreground transition hover:bg-muted lg:hidden`,"aria-label":`Tìm kiếm`,children:x?(0,R.jsx)(f,{className:`h-5 w-5`}):(0,R.jsx)(u,{className:`h-5 w-5`})}),(0,R.jsx)(`a`,{href:`tel:${c}`,"aria-label":`Gọi hotline ${s}`,className:`grid h-10 w-10 place-items-center rounded-lg text-[#16A34A] transition hover:bg-muted sm:hidden`,children:(0,R.jsx)(l,{className:`h-5 w-5`})}),(0,R.jsxs)(`div`,{className:`hidden items-center gap-2 pr-3 xl:flex`,children:[(0,R.jsx)(l,{className:`h-4 w-4 text-primary`}),(0,R.jsxs)(`div`,{className:`leading-tight`,children:[(0,R.jsx)(`div`,{className:`text-[11px] uppercase tracking-wide text-muted-foreground`,children:e.hotlineLabel}),e.hotline?(0,R.jsx)(`a`,{href:`tel:${e.hotline.replace(/\s/g,``)}`,className:`text-[13px] font-bold hover:text-primary`,children:e.hotline}):(0,R.jsx)(`span`,{className:`text-[13px] font-semibold text-muted-foreground`,children:`Đang cập nhật`})]})]}),(0,R.jsx)(a,{to:r?`/quan-tri`:`/login`,className:`hidden h-10 w-10 place-items-center rounded-lg text-foreground transition hover:bg-muted hover:text-primary sm:grid`,"aria-label":`Tài khoản`,children:(0,R.jsx)(I,{className:`h-5 w-5`})}),(0,R.jsx)(a,{to:`/yeu-thich`,className:`relative hidden h-10 w-10 place-items-center rounded-lg text-foreground transition hover:bg-muted hover:text-primary sm:grid`,"aria-label":`Yêu thích`,children:(0,R.jsx)(o,{className:`h-5 w-5`})}),(0,R.jsxs)(a,{to:`/gio-hang`,className:`relative grid h-10 w-10 place-items-center rounded-lg text-foreground transition hover:bg-muted hover:text-primary`,"aria-label":`Giỏ hàng`,children:[(0,R.jsx)(d,{className:`h-5 w-5`}),(0,R.jsx)(`span`,{className:`absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-white`,children:t})]})]})]}),x&&(0,R.jsx)(`div`,{className:`border-t border-border bg-white px-4 py-3 lg:hidden`,children:(0,R.jsxs)(`form`,{onSubmit:k,className:`relative`,children:[(0,R.jsx)(`input`,{value:m,onChange:e=>h(e.target.value),placeholder:`Tìm kiếm xe đạp, thương hiệu...`,className:`h-11 w-full rounded-full border border-border bg-muted/60 pl-4 pr-12 text-sm outline-none focus:border-primary focus:bg-white`,"aria-label":`Tìm kiếm sản phẩm`}),(0,R.jsx)(`button`,{type:`submit`,className:`absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full bg-primary text-white`,"aria-label":`Tìm kiếm`,children:(0,R.jsx)(u,{className:`h-4 w-4`})})]})}),(0,R.jsx)(`nav`,{className:`hidden border-t border-border lg:block`,children:(0,R.jsxs)(`div`,{className:`wrap flex h-12 items-center gap-1`,children:[(0,R.jsxs)(`div`,{className:`group relative`,children:[(0,R.jsxs)(`button`,{type:`button`,className:`flex h-12 items-center gap-2 rounded-t-md bg-primary px-5 text-[13px] font-bold uppercase tracking-wide text-white`,children:[`Danh mục sản phẩm`,(0,R.jsx)(N,{className:`h-4 w-4`})]}),(0,R.jsx)(`div`,{className:`invisible absolute left-0 top-full z-50 w-[760px] translate-y-1 rounded-b-xl border border-border bg-white p-5 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100`,children:(0,R.jsx)(`div`,{className:`grid grid-cols-4 gap-5`,children:S.map(e=>(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{className:`mb-2 text-[12px] font-bold uppercase tracking-wide text-foreground`,children:e.title}),(0,R.jsx)(`ul`,{className:`space-y-1.5`,children:e.links.map(e=>(0,R.jsx)(`li`,{children:(0,R.jsx)(a,{to:e.to,activeProps:{className:`text-[13px] text-muted-foreground transition-colors hover:text-primary`},activeOptions:{exact:!0},className:`text-[13px] text-muted-foreground transition-colors hover:text-primary`,children:e.label})},e.label))})]},e.title))})})]}),C.map(e=>(0,R.jsx)(a,{to:e.to,className:`rounded-md px-2.5 py-2 text-[12.5px] font-semibold uppercase tracking-wide text-foreground transition-colors hover:text-primary ${e.secondary?`hidden xl:inline-flex`:`inline-flex`}`,activeProps:{className:`text-primary`},children:e.label},e.label)),(0,R.jsx)(a,{to:`/so-sanh`,className:`ml-auto text-[12.5px] font-semibold text-muted-foreground transition-colors hover:text-primary`,children:`So sánh xe`})]})})]}),(0,R.jsx)(z,{open:_,onClose:()=>v(!1)})]})}var H=[{label:`Xe đạp thể thao`,to:`/xe-dap-the-thao`},{label:`Xe đạp địa hình`,to:`/xe-dap-dia-hinh`},{label:`Xe đạp đua`,to:`/xe-dap-dua`},{label:`Xe đạp học sinh`,to:`/xe-dap-hoc-sinh`},{label:`Xe đạp trẻ em`,to:`/xe-dap-tre-em`},{label:`Xe đạp nữ`,to:`/xe-dap-nu`}];function U(){let e=w();return(0,R.jsxs)(`footer`,{className:`mt-16 border-t border-border bg-[#101114] text-white/70`,children:[(0,R.jsxs)(`div`,{className:`wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`inline-flex rounded-lg bg-white px-3 py-2`,children:(0,R.jsx)(B,{src:e.logo,className:`h-9`})}),(0,R.jsx)(`p`,{className:`mt-4 max-w-xs text-sm leading-relaxed`,children:`Xe đạp cho mọi hành trình: địa hình, đường đua, học sinh và trẻ em. Tư vấn chọn xe theo nhu cầu, chiều cao và ngân sách.`}),(0,R.jsxs)(`div`,{className:`mt-5 space-y-2 text-sm`,children:[(0,R.jsxs)(`p`,{className:`flex items-center gap-2`,children:[(0,R.jsx)(l,{className:`h-4 w-4 text-primary`}),e.hotline?(0,R.jsx)(`a`,{href:`tel:${e.hotline.replace(/\s/g,``)}`,className:`hover:text-white`,children:e.hotline}):(0,R.jsx)(`span`,{children:`Hotline: đang cập nhật`})]}),(0,R.jsxs)(`p`,{className:`flex items-center gap-2`,children:[(0,R.jsx)(s,{className:`h-4 w-4 text-primary`}),e.email?(0,R.jsx)(`span`,{children:e.email}):(0,R.jsx)(`span`,{children:`Email: đang cập nhật`})]}),(0,R.jsxs)(`p`,{className:`flex items-start gap-2`,children:[(0,R.jsx)(c,{className:`mt-0.5 h-4 w-4 text-primary`}),e.address?(0,R.jsx)(`span`,{children:e.address}):(0,R.jsx)(`span`,{children:`Địa chỉ cửa hàng: đang cập nhật`})]})]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h3`,{className:`text-sm font-bold uppercase tracking-[0.14em] text-white`,children:`Dòng xe`}),(0,R.jsxs)(`ul`,{className:`mt-4 space-y-2 text-sm`,children:[H.map(e=>(0,R.jsx)(`li`,{children:(0,R.jsx)(a,{to:e.to,className:`transition-colors hover:text-white`,children:e.label})},e.to)),(0,R.jsx)(`li`,{children:(0,R.jsx)(a,{to:`/san-pham`,className:`transition-colors hover:text-white`,children:`Tất cả sản phẩm`})})]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h3`,{className:`text-sm font-bold uppercase tracking-[0.14em] text-white`,children:`Hỗ trợ khách hàng`}),(0,R.jsxs)(`ul`,{className:`mt-4 space-y-2 text-sm`,children:[(0,R.jsx)(`li`,{children:(0,R.jsx)(a,{to:`/tin-tuc`,className:`transition-colors hover:text-white`,children:`Tin tức & kiến thức`})}),(0,R.jsx)(`li`,{children:(0,R.jsx)(a,{to:`/so-sanh`,className:`transition-colors hover:text-white`,children:`So sánh xe`})}),(0,R.jsx)(`li`,{children:(0,R.jsx)(a,{to:`/gio-hang`,className:`transition-colors hover:text-white`,children:`Giỏ hàng`})}),(0,R.jsx)(`li`,{children:(0,R.jsx)(a,{to:`/lien-he`,className:`transition-colors hover:text-white`,children:`Liên hệ tư vấn`})}),(0,R.jsx)(`li`,{children:(0,R.jsx)(a,{to:`/quan-tri`,className:`transition-colors hover:text-white`,children:`Quản trị website`})})]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h3`,{className:`text-sm font-bold uppercase tracking-[0.14em] text-white`,children:`Nhận tư vấn chọn xe`}),(0,R.jsx)(`p`,{className:`mt-4 text-sm`,children:`Để lại nhu cầu, ROYAL BIKE sẽ liên hệ tư vấn mẫu xe phù hợp.`}),(0,R.jsx)(a,{to:`/lien-he`,className:`mt-4 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-[13px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#C6000B]`,children:`Gửi yêu cầu tư vấn`}),(0,R.jsx)(`p`,{className:`mt-5 text-[12px] leading-relaxed text-white/50`,children:T})]})]}),(0,R.jsx)(`div`,{className:`border-t border-white/10`,children:(0,R.jsxs)(`div`,{className:`wrap flex flex-col gap-2 py-5 text-[12.5px] text-white/50 sm:flex-row sm:items-center sm:justify-between`,children:[(0,R.jsxs)(`p`,{children:[`© `,new Date().getFullYear(),` ROYAL BIKE. Website demo phục vụ trình bày thiết kế.`]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap gap-4`,children:[C.slice(-2).map(e=>(0,R.jsx)(a,{to:e.to,className:`hover:text-white`,children:e.label},e.to)),(0,R.jsx)(a,{to:`/lien-he`,className:`hover:text-white`,children:`Chính sách & bảo hành`})]})]})})]})}var W=[`/xe-dap-dia-hinh`,`/xe-dap-the-thao`,`/xe-dap-dua`,`/xe-dap-hoc-sinh`,`/xe-dap-tre-em`,`/xe-dap-nu`],G=[`/gio-hang`,`/thanh-toan`];function K(){let e=w(),n=p(),r=M({select:e=>e.location.pathname}),i=e.hotline||``,a=i.replace(/\s/g,``);return!a||G.includes(r)?null:(0,R.jsxs)(`div`,{className:`floating-actions-container`,children:[(0,R.jsxs)(`a`,{href:e.zaloUrl||`https://zalo.me/0975555003`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Chat Zalo với ROYAL BIKE`,className:`floating-btn-item floating-btn-zalo`,children:[(0,R.jsx)(`img`,{src:`/royal-bike/images/floating/royal_bike_zalo.png`,alt:`Chat Zalo`,className:`floating-img-zalo`,loading:`lazy`}),(0,R.jsx)(`span`,{className:`floating-tooltip`,children:`Chat Zalo tư vấn`})]}),(0,R.jsxs)(`a`,{href:`tel:${a}`,"aria-label":`Gọi điện tư vấn ${i}`,className:`floating-btn-item floating-btn-call`,children:[(0,R.jsx)(`img`,{src:`/royal-bike/images/floating/royal_bike_goi_dien.png`,alt:`Gọi điện`,className:`floating-img-call`,loading:`lazy`}),(0,R.jsx)(`span`,{className:`floating-tooltip`,children:`Gọi ${i||`0975 555 003`}`})]})]})} function q(){let e=v.useLoaderData();return(0,R.jsx)(E,{settings:e?.settings,children:(0,R.jsx)(O,{data:e,children:(0,R.jsx)(j,{children:(0,R.jsxs)(`div`,{className:`flex min-h-screen flex-col bg-white`,children:[(0,R.jsx)(V,{}),(0,R.jsx)(`main`,{className:`flex-1`,children:(0,R.jsx)(h,{})}),(0,R.jsx)(U,{}),(0,R.jsx)(K,{})]})})})})}export{q as component};