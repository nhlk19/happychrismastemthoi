/**
 * ============================================================================
 * CẤU HÌNH NỘI DUNG NOELFLIX (SỬA CHỮ & LINK NHẠC TẠI ĐÂY)
 * ============================================================================
 */
window.NOEL_CONFIG = {
  netflixProfiles: [
    {
      id: "em",
      name: "Em",
      avatar: "assets/card/card-bow.jpg",
      badge: "Quà của anh",
    },
    {
      id: "anh",
      name: "Anh",
      avatar: "assets/card/card-him-curtain.jpg",
      badge: "Cây & Lời chúc",
    },
  ],

  couple: {
    partnerName: "Em",
    senderName: "Anh",
    badgeText: "24 • 12 • 2026 • Gửi từ phương xa",
    heroTitle: "Giáng Sinh An Lành, Em",
    heroSubtitle:
      "Tối nay không ở cạnh nhau được, anh làm góc nhỏ này để em có một đêm Noel ấm áp hơn.",
    distanceNote: "Dù ở xa, anh vẫn luôn nghĩ đến em.",
  },

  music: {
    youtubeUrl: "https://youtu.be/n9tWfOudupE?si=V53cLIDBcCZqlI6m",
    localAudioSrc: "",
    startSeconds: 0,
    endSeconds: 1080,
    trackLabel: "90s New York, Carols in the Car",
  },

  // 9 ảnh Locket & gương cho hàng "Thư Viện Locket" (không gian Em)
  locketGallery: [
    {
      src: "assets/extra/extra-locket-cliphair.jpg",
      title: "Khoảnh khắc 1",
      caption: "Khoảnh khắc kẹp tóc trên Locket.",
    },
    {
      src: "assets/extra/extra-elevator-roses.jpg",
      title: "Khoảnh khắc 2",
      caption: "Em cùng bó hoa hồng trong thang máy.",
    },
    {
      src: "assets/extra/extra-polkadot-mirror.jpg",
      title: "Khoảnh khắc 3",
      caption: "Áo chấm bi trước gương.",
    },
    {
      src: "assets/extra/extra-pink-ao.jpg",
      title: "Khoảnh khắc 4",
      caption: "Dịu dàng trong tà áo hồng.",
    },
    {
      src: "assets/extra/extra-fivestars.jpg",
      title: "Khoảnh khắc 5",
      caption: "Năm sao cho sự dễ thương của em.",
    },
    {
      src: "assets/extra/extra-coat-hat.jpg",
      title: "Khoảnh khắc 6",
      caption: "Áo dạ và mũ nồi ấm áp.",
    },
    {
      src: "assets/extra/extra-cheek-hand.jpg",
      title: "Khoảnh khắc 7",
      caption: "Ánh mắt nhìn thẳng ống kính.",
    },
    {
      src: "assets/extra/extra-closeup-eyes.jpg",
      title: "Khoảnh khắc 8",
      caption: "Đôi mắt rất sáng của em.",
    },
    {
      src: "assets/extra/extra-pink-cap.jpg",
      title: "Khoảnh khắc 9",
      caption: "Chiếc mũ hồng quen thuộc.",
    },
  ],

  // 5 tranh Noel bay ẩn/hiện trang trí quanh rìa màn hình (desktop)
  ambientNoelCards: [
    {
      src: "assets/noel/noel-cocoa.jpg",
      caption: "Một tách cacao nóng cho đêm đông.",
    },
    {
      src: "assets/noel/noel-reindeer.jpg",
      caption: "Ánh đèn nhỏ đêm Giáng Sinh.",
    },
    {
      src: "assets/noel/noel-gingerbread.jpg",
      caption: "Hai chiếc bánh gừng mùa đông.",
    },
    {
      src: "assets/noel/noel-snowglobe.svg",
      caption: "Quả cầu tuyết đêm Noel.",
    },
    {
      src: "assets/noel/noel-stockings.svg",
      caption: "Những chiếc tất Giáng Sinh.",
    },
  ],

  // 5 chiếc tất ở góc Lò sưởi (không gian Em)
  fireplaceWishes: [
    {
      id: "sock-1",
      color: "#9E2233",
      label: "Trời lạnh rồi, em nhớ giữ ấm và đi tất đầy đủ.",
    },
    {
      id: "sock-2",
      color: "#1E4D3B",
      label: "Noel năm nay tạm xa nhau, anh hẹn bù em một buổi hẹn thật trọn vẹn.",
    },
    {
      id: "sock-3",
      color: "#B97D2E",
      label: "Nhớ uống nước ấm và nghỉ ngơi sớm, đừng thức khuya.",
    },
    {
      id: "sock-4",
      color: "#7E1B2B",
      label: "Có những lúc anh thể hiện chưa khéo, nhưng anh luôn thương và ưu tiên em.",
    },
    {
      id: "sock-5",
      color: "#275B47",
      label: "Chúc em một đêm Giáng Sinh bình yên và thật nhiều niềm vui.",
    },
  ],

  // 6 ô quà Advent ("Phần tự design" — không gian Em)
  adventBoxes: [
    {
      day: "01",
      title: "Chuyến xe chở hoa",
      teaser: "Chạm để mở",
      type: "image",
      src: "assets/design/gift-car-roses.jpg",
      caption: "Bó hoa hồng cùng tấm thiệp anh mang đến cho em.",
    },
    {
      day: "02",
      title: "Ôm trọn bó hoa",
      teaser: "Chạm để mở",
      type: "image",
      src: "assets/design/gift-hug-roses.jpg",
      caption: "Dáng ôm bó hoa trông thật nhỏ bé và đáng yêu.",
    },
    {
      day: "03",
      title: "To See You",
      teaser: "Chạm để mở",
      type: "image",
      src: "assets/design/gift-cafe-crouch.jpg",
      caption: "Khoảnh khắc ngồi chờ ngày gặp lại em.",
    },
    {
      day: "04",
      title: "Trước gương quen",
      teaser: "Chạm để mở",
      type: "image",
      src: "assets/design/gift-mirror-couple.jpg",
      caption: "Bức ảnh đứng cạnh nhau trước gương.",
    },
    {
      day: "05",
      title: "Bên bó hoa hồng",
      teaser: "Chạm để mở",
      type: "image",
      src: "assets/design/gift-hallway-roses.jpg",
      caption: "Em rạng rỡ với bó hoa trên tay.",
    },
    {
      day: "06",
      title: "Khoảnh khắc lấp lánh",
      teaser: "Chạm để mở",
      type: "video",
      src: "assets/design/gift-puppy-clip.mp4",
      caption: "Đoạn video ngắn dễ thương của em.",
    },
  ],

  // Khoảnh khắc & Clip của em và hai đứa xếp thành cây thông kỷ niệm (14 khung)
  floatingMemories: [
    {
      title: "Nơ đỏ đêm Noel",
      type: "image",
      src: "assets/card/card-bow.jpg",
      caption: "Khoảnh khắc rạng rỡ nhất của em.",
    },
    {
      title: "Cuốn sổ Bon Appetit",
      type: "image",
      src: "assets/design/moment-bon-appetit.jpg",
      caption: "Cuốn photobooth lưu lại nhiều biểu cảm đáng nhớ.",
    },
    {
      title: "Chiều bên hồ",
      type: "image",
      src: "assets/design/moment-lake-mirror.jpg",
      caption: "Áo khoác lông ấm áp trong gió chiều.",
    },
    {
      title: "Phút thư giãn",
      type: "video",
      src: "assets/design/moment-squishy-clip.mp4",
      caption: "Khoảnh khắc nghịch ngợm đầy tiếng cười.",
    },
    {
      title: "Bữa tối ấm áp",
      type: "image",
      src: "assets/design/moment-night-dinner.jpg",
      caption: "Ánh đèn vàng và nụ cười của em.",
    },
    {
      title: "Locket 5:20 CH",
      type: "video",
      src: "assets/extra/extra-locket-fur.mp4",
      caption: "Đoạn clip ngắn trong chiếc áo lông ấm.",
    },
    {
      title: "Kẹp tóc đáng yêu",
      type: "image",
      src: "assets/extra/extra-locket-cliphair.jpg",
      caption: "Góc nghiêng nhẹ nhàng trên Locket.",
    },
    {
      title: "Cùng bó hoa hồng",
      type: "image",
      src: "assets/extra/extra-elevator-roses.jpg",
      caption: "Em cùng bó hoa hồng trong thang máy.",
    },
    {
      title: "Dịu dàng áo hồng",
      type: "image",
      src: "assets/extra/extra-pink-ao.jpg",
      caption: "Nét dịu dàng trong tà áo hồng.",
    },
    {
      title: "Áo dạ và mũ nồi",
      type: "image",
      src: "assets/extra/extra-coat-hat.jpg",
      caption: "Set đồ mùa đông thật ấm áp.",
    },
    {
      title: "Bên bó hoa hồng",
      type: "image",
      src: "assets/design/gift-hallway-roses.jpg",
      caption: "Em rạng rỡ với bó hoa trên tay.",
    },
    {
      title: "Áo chấm bi trước gương",
      type: "image",
      src: "assets/extra/extra-polkadot-mirror.jpg",
      caption: "Khoảnh khắc soi gương quen thuộc.",
    },
    {
      title: "Trước gương cùng nhau",
      type: "image",
      src: "assets/design/gift-mirror-couple.jpg",
      caption: "Bức ảnh đứng cạnh nhau thật bình yên.",
    },
    {
      title: "Khoảnh khắc lấp lánh",
      type: "video",
      src: "assets/design/gift-puppy-clip.mp4",
      caption: "Đoạn video ngắn dễ thương của em.",
    },
  ],

  // GÓC CỦA ANH — Tab 1: Trang trí cây thông texture thật (để em tự gắn đèn & phụ kiện)
  treeDecorateSection: {
    title: "Trang Trí Cây Thông Cho Anh",
    subtitle:
      "Cây thông mộc đã dựng sẵn rồi. Em tự gắn dây đèn, quả châu và ngôi sao lên tán cây giúp anh nhé.",
    accessories: [
      { id: "acc-light-warm", label: "Đèn vàng ấm", kind: "light", glow: "rgba(255, 224, 130, 0.9)" },
      { id: "acc-light-multi", label: "Đèn sắc màu", kind: "light", glow: "rgba(255, 160, 185, 0.85)" },
      { id: "acc-light-garland", label: "Dây đèn rủ", kind: "light", glow: "rgba(255, 214, 118, 0.88)" },
      { id: "acc-star", label: "Ngôi sao đỉnh", kind: "light", glow: "rgba(255, 226, 138, 0.92)" },
      { id: "acc-bauble-red", label: "Châu nhung đỏ" },
      { id: "acc-bauble-gold", label: "Châu vàng đồng" },
      { id: "acc-bow", label: "Nơ nhung" },
      { id: "acc-bell", label: "Chuông đồng" },
      { id: "acc-candy", label: "Kẹo gậy" },
      { id: "acc-snowflake", label: "Bông tuyết" },
      { id: "acc-heart", label: "Tim thủy tinh" },
      { id: "acc-pinecone", label: "Quả thông" },
    ],
  },

  // GÓC CỦA EM — Phong thư 4 đoạn (giữ nguyên chất giọng từ Thư.txt) + 5 ảnh "Phần Thiệp"
  letterSection: {
    sectionTitle: "Thư Anh Gửi Em",
    sectionSubtitle: "Mở dấu sáp để đọc từng đoạn thư và xem 5 tấm ảnh xung quanh.",
    openButtonText: "Mở thư",
    greeting: "Gửi em,",
    segments: [
      {
        tag: "Đoạn 1 / 4",
        text: "Hí lu, Giáng Sinh này không được ở gần nhau nên là anh cũng khá buồn, buồn vì thương em, buồn vì hơi áy náy vì anh không muốn em cô đơn, vừa lạnh vừa buồn. Dù sao thì cũng đã xa rồi, thật sự anh cũng chỉ muốn em luôn vui thui, dù anh hay làm em buồn nhưng sự ưu tiên về cảm xúc mà anh muốn em luôn có là anh không muốn để em thua ai cả :)))) Tính anh vừa sở hữu vừa gia trưởng mà, nhờn đi.",
      },
      {
        tag: "Đoạn 2 / 4",
        text: "Thì dù ở xa anh vẫn phải có một chút quà nhỏ dành cho em, quà lớn để sau vì gặp mới cóa, còn quà nhỏ cứ phải là một chút, lâu lắm anh mới có handmade dành cho em. Đừng nhờn khi nghĩ anh khum handmade nha, anh vẫn làm nhưng nó bằng đôi tay trên máy tính, cũng chất xám nhiều đó em ợ.",
      },
      {
        tag: "Đoạn 3 / 4",
        text: "Đây là món quà Giáng Sinh mà chỉ em có, anh tự tin z :))) Anh chúc em Giáng Sinh này sẽ ấm áp dù trời lạnh vãi, nhưng sẽ đọc những dòng này với tâm trạng vui nhất, với sự ấm áp online từ anh. Đó dù em nghĩ anh khum thương em, khum iu em nhưng em bít mà, anh thể hiện không được tốt, đôi khi anh luôn cố gắng thể hiện bằng cách hành động mà lại không đủ tốt.",
      },
      {
        tag: "Đoạn 4 / 4",
        text: "Thui thì anh vẫn mong em luôn vui, không được buồn đâu và cùng nhau đón Giáng Sinh on nhai mà vẫn luôn ấm nhó =))) ĐI TẤT ZÔ THÌ MỚI BỚT LẠNH, CÃI CÃI ĐI EM Ợ NHỜN GIEN ĐI NHE!",
        closing: "HAPPY CHRISTMASSSSSS BAE <3",
      },
    ],
    photos: [
      {
        src: "assets/card/card-pixie-strip.jpg",
        title: "Pixie Photobooth",
        caption: "Bốn khung hình rèm đỏ kỷ niệm của hai đứa.",
        style: "strip",
      },
      {
        src: "assets/card/card-booth-screen.jpg",
        title: "Màn hình booth",
        caption: "Khoảnh khắc chụp vội qua màn hình.",
        style: "polaroid",
      },
      {
        src: "assets/card/card-bow.jpg",
        title: "Nơ đỏ Giáng Sinh",
        caption: "Chiếc nơ đỏ hợp nhất với mùa đông.",
        style: "polaroid",
      },
      {
        src: "assets/card/card-him-curtain.jpg",
        title: "Anh trong booth",
        caption: "Một chút nghiêm túc nhưng luôn hướng về em.",
        style: "polaroid",
      },
      {
        src: "assets/card/card-childhood.jpg",
        title: "Ngày nhỏ",
        caption: "Tấm ảnh hồi bé rất đáng yêu của em.",
        style: "cutout",
      },
    ],
  },

  // Firebase Realtime Database dùng chung để đồng bộ giữa điện thoại của em & máy của anh
  firebaseDbUrl: "https://chrismast-9fd0f-default-rtdb.asia-southeast1.firebasedatabase.app",

  // GÓC CỦA ANH — Tab 2: Tấm thư em viết gửi anh
  replySection: {
    title: "Tấm Thư Em Gửi Anh",
    subtitle:
      "Trang trí cây thông xong rồi thì viết cho anh vài dòng gửi gắm mùa Giáng Sinh năm nay nhé.",
    quickMoods: [
      "Giáng Sinh an lành",
      "Nhớ anh",
      "Ấm áp rồi",
      "Sớm gặp lại",
    ],
    placeholder: "Viết những lời em muốn nhắn gửi cho anh vào đây...",
    submitText: "Dán dấu sáp & Gửi thư",
    cloudEndpointUrl: "https://chrismast-9fd0f-default-rtdb.asia-southeast1.firebasedatabase.app/replies.json",
  },

  hugSection: {
    buttonText: "Gửi anh một cái ôm",
    hugMessages: [
      "Anh đã nhận được một cái ôm từ xa.",
      "Cảm ơn em, thấy ấm hơn nhiều rồi.",
      "Thêm một cái ôm nữa dành cho đêm Giáng Sinh.",
      "Hẹn gặp lại để anh ôm em thật chặt.",
    ],
    couponTag: "LỜI HẸN",
    couponTitle: "Ngày Gặp Lại",
    couponText:
      "Món quà lớn hơn anh giữ cho ngày hai đứa gặp lại, cùng một buổi hẹn thật trọn vẹn.",
    couponFooter: "Luôn giữ lời với em.",
  },

  // GÓC DƯỚI TRANG CHỦ EM: 1) Phiếu hẹn bù, 2) Quả cầu tuyết, 4) Dây đèn ngủ Noel
  dateCoupons: [
    {
      code: "VÉ 01",
      title: "Bữa Tối Không Vội Vã",
      desc: "Một buổi ăn tối ấm áp cạnh nhau, không phải vội nhìn đồng hồ.",
      validity: "DÙNG 1 BUỔI HẸN",
    },
    {
      code: "VÉ 02",
      title: "Đi Chụp Photobooth",
      desc: "Chụp bù thật nhiều tấm photobooth mới thật xinh cùng anh.",
      validity: "DÙNG 1 BUỔI CHƠI",
    },
    {
      code: "VÉ 03",
      title: "Trà Sữa Em Thèm",
      desc: "Bất kỳ lúc nào em thèm trà sữa hay đồ ngọt, anh đặt gửi em ngay.",
      validity: "BẤT KỲ LÚC NÀO",
    },
    {
      code: "VÉ 04",
      title: "Một Cái Ôm Thật Chặt",
      desc: "Đổi ngay một cái ôm thật lâu ngay giây đầu tiên hai đứa gặp lại.",
      validity: "NGAY KHI GẶP LẠI",
    },
  ],

  snowglobeNotes: [
    "Nách em đỡ lạnh chưa :)))",
    "Cái đầu ơi chưn em lém rồi đây này!",
    "Đi tất zô chưa đấy hay lại cãi anh nữa?",
    "Lắc mạnh thế rơi hết tuyết vào mặt anh bây giờ ơ kìa.",
    "Ở xa không véo má được nên tạm lắc quả cầu đỡ ghiền zậy.",
    "Trời lạnh vãi ra mà cứ thích mặc phong phanh, nhờn gien đi!",
    "Thơm cái nách giờ :)))",
  ],

  nightBulbNotes: [
    { color: "#F6C85F", label: "Bóng 1: Uống ngụm nước ấm trước khi ngủ cho đỡ rát họng." },
    { color: "#E05263", label: "Bóng 2: Kéo chăn kín vai, đêm nay gió mùa về lạnh lắm." },
    { color: "#4CAF80", label: "Bóng 3: Cất điện thoại sớm đi ngủ, sáng mai anh gọi em dậy." },
    { color: "#FF9FB2", label: "Bóng 4: Có chuyện gì mệt cứ nhắn anh nghe, đừng giữ một mình." },
    { color: "#FFF2C6", label: "Bóng 5: Chúc em một đêm Giáng Sinh bình yên và ngủ thật sâu." },
  ],
};
