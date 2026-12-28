export const site = {
  url: 'https://rice-mill.workday.com.de',
  shortName: 'Tư Thăng',
  title: 'Xay Xát Lúa Gạo Tư Thăng - Long Thuận, Tây Ninh',
  description:
    'Xay lúa, xay bắp, mua bán lúa gạo, cám, tấm, nhận gửi lúa xay dần tại Long Thuận, Tây Ninh. Gọi 0387 619 723.',
  shareImageAlt: 'Bảng hiệu Xay Xát Lúa Gạo Tư Thăng bên dàn máy xay lúa',
}

export const hero = {
  title: 'Xay Xát Lúa Gạo',
  titleAccent: 'Tư Thăng',
  signLine: 'Mua bán lúa, gạo, cám, tấm',
  subtitle:
    'Xay lúa, xay bắp, nhận gửi lúa xay dần cho bà con Long Thuận, Tây Ninh. ' +
    'Cần chở lúa tận nhà thì gọi hỏi trước.',
  ctaPrimary: 'Gọi 0387 619 723',
  ctaPrimaryHref: 'tel:0387619723',
  ctaSecondary: 'Xem dịch vụ',
  ctaSecondaryHref: '#dich-vu',
  sceneAlt:
    'Hình vẽ cỗ máy xay của nhà máy: thùng sàng gỗ trên khung cao, gầu tải sát mái, bánh đà lớn, máy phễu đỏ, thau gạo và chồng bao lúa đỏ.',
}

export const serviceSection = {
  title: 'Dịch vụ của nhà máy',
  subtitle: 'Bà con cần gì cứ ghé, hoặc gọi hỏi trước.',
}

export type ServiceIconName = 'paddy' | 'sack' | 'mill' | 'store' | 'cart'

export const services: { icon: ServiceIconName; title: string; description: string }[] = [
  {
    icon: 'mill',
    title: 'Xay lúa, xay bắp',
    description: 'Nhận xay lúa, xay bắp. Nông sản khác thì gọi hỏi trước.',
  },
  {
    icon: 'paddy',
    title: 'Mua, bán lúa',
    description: 'Mua lúa đã phơi khô, không mua lúa tươi. Giá cả gọi hỏi trước.',
  },
  {
    icon: 'sack',
    title: 'Bán gạo, cám, tấm',
    description: 'Gạo trắng, cám, tấm bán cho hộ gia đình và thương lái.',
  },
  {
    icon: 'store',
    title: 'Gửi lúa, xay dần',
    description: 'Gửi lúa tại kho nhà máy, cần bao nhiêu xay bấy nhiêu.',
  },
  {
    icon: 'cart',
    title: 'Tới tận nhà',
    description: 'Chở lúa, thu mua tận nơi trong vùng. Gọi trước để nhà máy sắp xếp.',
  },
]

export const contact = {
  sectionTitle: 'Liên hệ nhà máy',
  sectionSubtitle: 'Hỏi giá lúa, giá gạo hay cần xay lúa, bà con cứ gọi.',
  phone: '0387619723',
  phoneDisplay: '0387 619 723',
  phoneLabel: 'Số điện thoại',
  address: 'Ngã 3, Ấp Ngã Tắc, Xã Long Thuận, Tỉnh Tây Ninh',
  addressLabel: 'Địa chỉ',
  hours: '6:00 đến 18:00 hằng ngày. Lễ, Tết nên gọi trước.',
  hoursLabel: 'Giờ làm việc',
  mapHref: 'https://maps.app.goo.gl/Vh8pHf8ci4baVhCY9',
  mapLabel: 'Xem đường đi',
}

export const nav = {
  brand: 'Xay Xát Tư Thăng',
  contactLabel: 'Liên hệ',
  contactHref: '#lien-he',
  serviceLabel: 'Dịch vụ',
  serviceHref: '#dich-vu',
}

export const footer = {
  brand: 'Xay Xát Lúa Gạo Tư Thăng',
  tagline: 'Cảm ơn bà con đã ghé.',
}
