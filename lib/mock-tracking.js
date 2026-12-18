const mocks = [
  {
    id: "6284019375621",
    orderId: "NY193847",
    carrier: "Ekart",
    current: "delivered",
    expected: null,
    steps: [
      { id: "placed", at: "2026-12-10T11:18:00+05:30", done: true, detail: { en: "Order placed on Nilaya", hi: "Nilaya पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-10T17:05:00+05:30", done: true, detail: { en: "Packed at the Kochi warehouse", hi: "कोच्चि वेयरहाउस में पैक हुआ" } },
      { id: "shipped", at: "2026-12-11T08:30:00+05:30", done: true, detail: { en: "Shipped with Ekart from Kochi hub", hi: "कोच्चि हब से Ekart के साथ शिप हुआ" } },
      { id: "out", at: "2026-12-14T08:40:00+05:30", done: true, detail: { en: "Out for delivery in Panampilly Nagar", hi: "पनमपिली नगर में डिलीवरी के लिए निकला" } },
      { id: "delivered", at: "2026-12-14T13:55:00+05:30", done: true, detail: { en: "Delivered to the customer", hi: "ग्राहक को डिलीवर हो गया" } },
    ],
    items: [
      {
        name: "Soft Cotton Anarkali Set",
        image: "/images/angles/women-suit3-16-1.jpg",
        size: "L",
        qty: 1,
        price: 7850,
      },
    ],
    address: {
      name: "Priya Nair",
      lines: ["27, Panampilly Nagar", "Kochi, Kerala 682036"],
      phone: "+91 98470 12345",
    },
    payment: { method: "upi", status: "paid", detail: { en: "Paid with UPI", hi: "UPI से भुगतान हो गया" } },
    subtotal: 7850,
    shipping: 0,
    total: 7850,
  },
  {
    id: "4159028371640",
    orderId: "NY204958",
    carrier: "Delhivery",
    current: "out",
    expected: "2026-12-18T19:00:00+05:30",
    steps: [
      { id: "placed", at: "2026-12-15T16:42:00+05:30", done: true, detail: { en: "Order placed on Nilaya", hi: "Nilaya पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-16T12:10:00+05:30", done: true, detail: { en: "Packed at the Ahmedabad warehouse", hi: "अहमदाबाद वेयरहाउस में पैक हुआ" } },
      { id: "shipped", at: "2026-12-17T07:55:00+05:30", done: true, detail: { en: "Shipped with Delhivery from Ahmedabad hub", hi: "अहमदाबाद हब से Delhivery के साथ शिप हुआ" } },
      { id: "out", at: "2026-12-18T08:48:00+05:30", done: true, detail: { en: "Out for delivery on CG Road", hi: "सीजी रोड पर डिलीवरी के लिए निकला" } },
      { id: "delivered", at: null, done: false, detail: { en: "Delivery expected today", hi: "डिलीवरी आज अपेक्षित है" } },
    ],
    items: [
      {
        name: "Evening Textured Weave Three-Piece Suit",
        image: "/images/angles/men-suit3-05-1.jpg",
        size: "42",
        qty: 1,
        price: 5550,
      },
    ],
    address: {
      name: "Vikram Joshi",
      lines: ["88, CG Road, Navrangpura", "Ahmedabad, Gujarat 380009"],
      phone: "+91 98250 11190",
    },
    payment: { method: "card", status: "paid", detail: { en: "Paid with card · Mastercard •••• 2291", hi: "कार्ड से भुगतान · Mastercard •••• 2291" } },
    subtotal: 5550,
    shipping: 0,
    total: 5550,
  },
  {
    id: "XPR7741209836",
    orderId: "NY315069",
    carrier: "Xpressbees",
    current: "shipped",
    expected: "2026-12-22T20:00:00+05:30",
    steps: [
      { id: "placed", at: "2026-12-16T09:28:00+05:30", done: true, detail: { en: "Order placed on Nilaya", hi: "Nilaya पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-16T15:50:00+05:30", done: true, detail: { en: "Packed at the Jaipur warehouse", hi: "जयपुर वेयरहाउस में पैक हुआ" } },
      { id: "shipped", at: "2026-12-17T11:20:00+05:30", done: true, detail: { en: "Shipped with Xpressbees from Jaipur hub", hi: "जयपुर हब से Xpressbees के साथ शिप हुआ" } },
      { id: "out", at: null, done: false, detail: { en: "Reaches the local hub next", hi: "अगला पड़ाव लोकल हब" } },
      { id: "delivered", at: null, done: false, detail: { en: "Expected by 22 Dec", hi: "22 दिसम्बर तक अपेक्षित" } },
    ],
    items: [
      {
        name: "Relaxed Crepe Co-ord Set",
        image: "/images/angles/women-suit2-07-1.jpg",
        size: "M",
        qty: 1,
        price: 3400,
      },
    ],
    address: {
      name: "Sana Qureshi",
      lines: ["15, Civil Lines", "Jaipur, Rajasthan 302006"],
      phone: "+91 94140 12876",
    },
    payment: { method: "upi", status: "paid", detail: { en: "Paid with UPI", hi: "UPI से भुगतान हो गया" } },
    subtotal: 3400,
    shipping: 0,
    total: 3400,
  },
  {
    id: "91283074651",
    orderId: "NY426170",
    carrier: "Blue Dart",
    current: "packed",
    expected: "2026-12-23T20:00:00+05:30",
    steps: [
      { id: "placed", at: "2026-12-17T18:36:00+05:30", done: true, detail: { en: "Order placed on Nilaya", hi: "Nilaya पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-18T10:15:00+05:30", done: true, detail: { en: "Packed and waiting for Blue Dart pickup", hi: "पैक हो गया, Blue Dart पिकअप का इंतज़ार" } },
      { id: "shipped", at: null, done: false, detail: { en: "Pickup scheduled", hi: "पिकअप तय है" } },
      { id: "out", at: null, done: false, detail: { en: "Not out for delivery yet", hi: "अभी डिलीवरी के लिए नहीं निकला" } },
      { id: "delivered", at: null, done: false, detail: { en: "Expected by 23 Dec", hi: "23 दिसम्बर तक अपेक्षित" } },
    ],
    items: [
      {
        name: "Everyday Cotton Button-Down Shirt",
        image: "/images/angles/women-shirt-13-1.jpg",
        size: "M",
        qty: 1,
        price: 1300,
      },
    ],
    address: {
      name: "Arjun Menon",
      lines: ["403, Brigade Road", "Bengaluru, Karnataka 560001"],
      phone: "+91 98860 12340",
    },
    payment: { method: "cod", status: "cod", detail: { en: "Cash on delivery", hi: "कैश ऑन डिलीवरी" } },
    subtotal: 1300,
    shipping: 0,
    total: 1300,
  },
  {
    id: "EK5501928374",
    orderId: "NY537281",
    carrier: "Ekart",
    current: "delivered",
    expected: null,
    steps: [
      { id: "placed", at: "2026-12-05T15:12:00+05:30", done: true, detail: { en: "Order placed on Nilaya", hi: "Nilaya पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-06T09:40:00+05:30", done: true, detail: { en: "Packed at the Noida warehouse", hi: "नोएडा वेयरहाउस में पैक हुआ" } },
      { id: "shipped", at: "2026-12-06T16:25:00+05:30", done: true, detail: { en: "Shipped with Ekart from Noida hub", hi: "नोएडा हब से Ekart के साथ शिप हुआ" } },
      { id: "out", at: "2026-12-09T08:20:00+05:30", done: true, detail: { en: "Out for delivery in Sector 18", hi: "सेक्टर 18 में डिलीवरी के लिए निकला" } },
      { id: "delivered", at: "2026-12-09T17:06:00+05:30", done: true, detail: { en: "Delivered to the customer", hi: "ग्राहक को डिलीवर हो गया" } },
    ],
    items: [
      {
        name: "Tailored Wool Blend Two-Piece Suit",
        image: "/images/angles/men-suit2-01-1.jpg",
        size: "38",
        qty: 1,
        price: 2500,
      },
    ],
    address: {
      name: "Neha Kapoor",
      lines: ["62, Sector 18", "Noida, Uttar Pradesh 201301"],
      phone: "+91 98110 98765",
    },
    payment: { method: "upi", status: "paid", detail: { en: "Paid with UPI", hi: "UPI से भुगतान हो गया" } },
    subtotal: 2500,
    shipping: 0,
    total: 2500,
  },
];

const byId = new Map(mocks.map((order) => [order.id.toUpperCase(), { ...order, demo: true }]));

export function findMockTracking(id) {
  return byId.get(String(id || "").trim().toUpperCase()) || null;
}
