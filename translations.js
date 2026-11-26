/* =========================================================
   KIYBER.UZ — Tarjimalar (O'zbek / English / Русский)
   ========================================================= */
(function (root) {
  "use strict";

  const UI = {
    uz: {
      "nav.home": "Bosh sahifa", "nav.all": "Barcha kompyuterlar", "nav.laptops": "Noutbuklar", "nav.gaming": "Gaming PC",
      "nav.parts": "Kompyuter qismlari", "nav.accessories": "Aksessuarlar", "nav.about": "Biz haqimizda", "nav.contact": "Aloqa",
      "nav.search": "Mahsulot, brend yoki model qidiring...", "nav.login": "Kirish", "nav.logout": "Chiqish", "nav.cart": "Savatcha",
      "nav.theme": "Tun / kun rejimi", "nav.menu": "Menyu",
      "hero.badge": "2026 — yangi avlod texnikasi", "hero.title1": "Kuchli kompyuterlar.", "hero.title2": "Ishonchli do'kon.",
      "hero.text": "Gaming PC, noutbuklar, monitorlar va butlovchi qismlar — 240 dan ortiq original mahsulot, rasmiy kafolat va O'zbekiston bo'ylab yetkazib berish.",
      "hero.cta": "Katalogni ko'rish", "hero.cta2": "Gaming PC", "hero.stat1": "mahsulot", "hero.stat2": "brend", "hero.stat3": "viloyatga yetkazish",
      "cats.title": "Kategoriyalar", "cats.sub": "Kerakli bo'limni tanlang",
      "catalog.title": "Mahsulotlar katalogi", "catalog.found": "ta mahsulot topildi", "catalog.empty": "Hech narsa topilmadi. Filtrlarni o'zgartirib ko'ring.",
      "catalog.more": "Yana ko'rsatish", "catalog.reset": "Filtrlarni tozalash",
      "filter.title": "Filtrlar", "filter.category": "Kategoriya", "filter.allCats": "Barcha kategoriyalar", "filter.brand": "Brend", "filter.allBrands": "Barcha brendlar",
      "filter.price": "Narx (so'm)", "filter.min": "dan", "filter.max": "gacha", "filter.apply": "Qo'llash", "filter.inStock": "Faqat mavjudlari", "filter.discount": "Faqat chegirmadagilar",
      "sort.label": "Saralash", "sort.default": "Tavsiya etilgan", "sort.cheap": "Eng arzon", "sort.expensive": "Eng qimmat", "sort.new": "Eng yangi", "sort.popular": "Eng mashhur", "sort.bestseller": "Eng ko'p sotilgan",
      "group.pc": "Kompyuterlar", "group.laptop": "Noutbuklar", "group.parts": "Qismlar", "group.accessory": "Aksessuarlar",
      "card.details": "Batafsil", "card.add": "Savatchaga", "card.order": "Buyurtma", "card.inStock": "Mavjud", "card.pcs": "dona", "card.sold": "sotilgan", "card.added": "Savatchaga qo'shildi", "card.new": "Yangi",
      "card.outOfStock": "Omborda yetarli emas",
      "pd.specs": "Texnik xususiyatlari", "pd.desc": "Tavsif", "pd.qty": "Miqdor", "pd.availability": "Mavjudligi", "pd.brand": "Brend", "pd.category": "Kategoriya", "pd.reviews": "sharh",
      "pd.warranty": "Rasmiy kafolat 12 oy", "pd.delivery": "Toshkent bo'ylab 24 soatda, viloyatlarga 2–4 kunda yetkazish",
      "cart.title": "Savatcha", "cart.empty": "Savatchangiz bo'sh", "cart.emptySub": "Katalogdan mahsulot tanlang", "cart.total": "Umumiy summa", "cart.items": "Mahsulotlar soni",
      "cart.checkout": "Buyurtma berish", "cart.clear": "Savatchani tozalash", "cart.remove": "O'chirish", "cart.removeAsk": "Savatchadan o'chirilsinmi?", "cart.yes": "Ha, o'chirish", "cart.no": "Yo'q",
      "cart.removed": "Mahsulot savatchadan o'chirildi", "cart.sum": "Jami", "cart.unit": "Narxi", "cart.maxStock": "Omborda shuncha mahsulot bor",
      "order.title": "Buyurtmani rasmiylashtirish", "order.name": "Ism va familiya", "order.phone": "Telefon raqami", "order.region": "Viloyat", "order.chooseRegion": "Viloyatni tanlang",
      "order.district": "Tuman yoki shahar", "order.address": "Yetkazib berish manzili", "order.comment": "Qo'shimcha izoh (ixtiyoriy)", "order.items": "Buyurtma mahsulotlari",
      "order.confirm": "Buyurtmani tasdiqlash", "order.sending": "Yuborilmoqda...", "order.success": "Buyurtmangiz muvaffaqiyatli qabul qilindi!",
      "order.successSub": "Operatorimiz tez orada siz bilan bog'lanadi.", "order.fail": "Buyurtma yuborilmadi", "order.failNet": "Server bilan aloqa yo'q. Internetni tekshiring yoki birozdan keyin urinib ko'ring.",
      "order.failLocal": "Buyurtma faqat sayt Vercel'ga joylanganda yuboriladi (backend /api/order kerak).", "order.number": "Buyurtma raqami", "order.close": "Yopish",
      "auth.login": "Kirish", "auth.register": "Ro'yxatdan o'tish", "auth.firstName": "Ism", "auth.lastName": "Familiya", "auth.phone": "Telefon raqami", "auth.email": "Email",
      "auth.password": "Parol", "auth.password2": "Parolni tasdiqlash", "auth.submitLogin": "Kirish", "auth.submitRegister": "Ro'yxatdan o'tish",
      "auth.demo": "DEMO REJIM: hisoblar faqat shu brauzerda saqlanadi (parol ochiq holda emas, SHA-256 xesh ko'rinishida). Haqiqiy autentifikatsiya uchun backend xizmati (masalan, Supabase yoki Firebase Auth) ulanishi kerak.",
      "auth.welcome": "Xush kelibsiz", "auth.registered": "Ro'yxatdan muvaffaqiyatli o'tdingiz", "auth.loggedOut": "Hisobdan chiqdingiz", "auth.noAccount": "Hisobingiz yo'qmi?", "auth.haveAccount": "Hisobingiz bormi?",
      "err.required": "Bu maydonni to'ldiring", "err.name": "Kamida 2 ta harf kiriting", "err.phone": "Telefon raqami +998 XX XXX XX XX ko'rinishida bo'lsin", "err.email": "Email manzil noto'g'ri",
      "err.password": "Parol kamida 8 belgi, harf va raqamdan iborat bo'lsin", "err.password2": "Parollar mos kelmadi", "err.exists": "Bu email bilan hisob allaqachon mavjud",
      "err.login": "Email yoki parol noto'g'ri", "err.address": "Manzilni to'liqroq kiriting (kamida 5 belgi)", "err.region": "Viloyatni tanlang", "err.cartEmpty": "Savatcha bo'sh",
      "about.title": "Biz haqimizda", "about.text": "KIYBER.UZ — O'zbekistondagi zamonaviy kompyuter texnikasi do'koni. Biz faqat original mahsulotlarni rasmiy kafolat bilan sotamiz, har bir mijozga kompyuter yig'ish va tanlashda bepul maslahat beramiz.",
      "about.f1": "Original mahsulotlar", "about.f1t": "Faqat rasmiy distribyutorlardan", "about.f2": "Rasmiy kafolat", "about.f2t": "12 oydan 36 oygacha",
      "about.f3": "Tez yetkazish", "about.f3t": "Butun O'zbekiston bo'ylab", "about.f4": "Professional yig'ish", "about.f4t": "Gaming PC'ni 24 soatda yig'amiz",
      "contact.title": "Aloqa", "contact.sub": "Savollaringiz bormi? Biz bilan bog'laning", "contact.phone": "Telefon", "contact.email": "Email", "contact.address": "Manzil",
      "contact.addressText": "Toshkent shahri", "contact.hours": "Ish vaqti", "contact.hoursText": "Har kuni 09:00 — 21:00", "contact.telegram": "Telegram orqali yozish",
      "footer.about": "Premium kompyuterlar, noutbuklar va butlovchi qismlar internet-do'koni. Original mahsulotlar, rasmiy kafolat, tez yetkazib berish.",
      "footer.catalog": "Katalog", "footer.info": "Ma'lumot", "footer.contacts": "Aloqa", "footer.terms": "Foydalanish shartlari", "footer.privacy": "Maxfiylik siyosati", "footer.rights": "Barcha huquqlar himoyalangan.",
      "terms.text": "Saytdagi narxlar so'mda ko'rsatilgan va o'zgarishi mumkin. Buyurtma operator tomonidan telefon orqali tasdiqlangandan so'ng kuchga kiradi. Mahsulotni qabul qilishda tekshirib oling. Kafolat shartlari ishlab chiqaruvchi qoidalariga muvofiq.",
      "privacy.text": "Buyurtma uchun kiritgan ism, telefon va manzilingiz faqat buyurtmani yetkazish uchun ishlatiladi va uchinchi shaxslarga berilmaydi. Til, tema va savatcha ma'lumotlari faqat brauzeringizda (LocalStorage) saqlanadi.",
      "srv.VALIDATION": "Ma'lumotlar noto'g'ri to'ldirilgan", "srv.ITEMS": "Savatchadagi mahsulotlar topilmadi yoki noto'g'ri", "srv.STOCK": "Omborda yetarli mahsulot yo'q",
      "srv.RATE_LIMIT": "Juda ko'p urinish. Bir necha daqiqadan so'ng qayta urinib ko'ring", "srv.CONFIG": "Server sozlanmagan (BOT_TOKEN yoki CHAT_ID yo'q)",
      "srv.TELEGRAM": "Telegramga yuborib bo'lmadi. Birozdan keyin qayta urinib ko'ring", "srv.METHOD": "Noto'g'ri so'rov turi", "srv.BAD_JSON": "Noto'g'ri so'rov", "srv.SPAM": "So'rov rad etildi",
      "img.source": "Rasm manbai", "som": "so'm", "close": "Yopish", "lang": "Til"
    },
    en: {
      "nav.home": "Home", "nav.all": "All computers", "nav.laptops": "Laptops", "nav.gaming": "Gaming PC",
      "nav.parts": "PC components", "nav.accessories": "Accessories", "nav.about": "About us", "nav.contact": "Contact",
      "nav.search": "Search product, brand or model...", "nav.login": "Sign in", "nav.logout": "Sign out", "nav.cart": "Cart",
      "nav.theme": "Dark / light mode", "nav.menu": "Menu",
      "hero.badge": "2026 — next-gen hardware", "hero.title1": "Powerful computers.", "hero.title2": "A store you can trust.",
      "hero.text": "Gaming PCs, laptops, monitors and components — 240+ original products, official warranty and delivery across Uzbekistan.",
      "hero.cta": "Browse catalog", "hero.cta2": "Gaming PC", "hero.stat1": "products", "hero.stat2": "brands", "hero.stat3": "regions delivered",
      "cats.title": "Categories", "cats.sub": "Pick the section you need",
      "catalog.title": "Product catalog", "catalog.found": "products found", "catalog.empty": "Nothing found. Try changing the filters.",
      "catalog.more": "Show more", "catalog.reset": "Reset filters",
      "filter.title": "Filters", "filter.category": "Category", "filter.allCats": "All categories", "filter.brand": "Brand", "filter.allBrands": "All brands",
      "filter.price": "Price (UZS)", "filter.min": "from", "filter.max": "to", "filter.apply": "Apply", "filter.inStock": "In stock only", "filter.discount": "On sale only",
      "sort.label": "Sort", "sort.default": "Recommended", "sort.cheap": "Cheapest", "sort.expensive": "Most expensive", "sort.new": "Newest", "sort.popular": "Most popular", "sort.bestseller": "Best selling",
      "group.pc": "Computers", "group.laptop": "Laptops", "group.parts": "Components", "group.accessory": "Accessories",
      "card.details": "Details", "card.add": "Add to cart", "card.order": "Order", "card.inStock": "In stock", "card.pcs": "pcs", "card.sold": "sold", "card.added": "Added to cart", "card.new": "New",
      "card.outOfStock": "Not enough stock",
      "pd.specs": "Specifications", "pd.desc": "Description", "pd.qty": "Quantity", "pd.availability": "Availability", "pd.brand": "Brand", "pd.category": "Category", "pd.reviews": "reviews",
      "pd.warranty": "Official 12-month warranty", "pd.delivery": "Delivery in Tashkent within 24h, to regions in 2–4 days",
      "cart.title": "Cart", "cart.empty": "Your cart is empty", "cart.emptySub": "Pick something from the catalog", "cart.total": "Total", "cart.items": "Items",
      "cart.checkout": "Checkout", "cart.clear": "Clear cart", "cart.remove": "Remove", "cart.removeAsk": "Remove from cart?", "cart.yes": "Yes, remove", "cart.no": "No",
      "cart.removed": "Item removed from cart", "cart.sum": "Subtotal", "cart.unit": "Price", "cart.maxStock": "That's all we have in stock",
      "order.title": "Checkout", "order.name": "Full name", "order.phone": "Phone number", "order.region": "Region", "order.chooseRegion": "Choose region",
      "order.district": "District or city", "order.address": "Delivery address", "order.comment": "Comment (optional)", "order.items": "Order items",
      "order.confirm": "Confirm order", "order.sending": "Sending...", "order.success": "Your order has been received successfully!",
      "order.successSub": "Our operator will contact you shortly.", "order.fail": "Order was not sent", "order.failNet": "No connection to the server. Check your internet or try again later.",
      "order.failLocal": "Orders are sent only when the site is deployed on Vercel (backend /api/order required).", "order.number": "Order number", "order.close": "Close",
      "auth.login": "Sign in", "auth.register": "Sign up", "auth.firstName": "First name", "auth.lastName": "Last name", "auth.phone": "Phone number", "auth.email": "Email",
      "auth.password": "Password", "auth.password2": "Confirm password", "auth.submitLogin": "Sign in", "auth.submitRegister": "Create account",
      "auth.demo": "DEMO MODE: accounts are stored only in this browser (passwords are stored as SHA-256 hashes, not plain text). Real authentication requires a backend service (e.g. Supabase or Firebase Auth).",
      "auth.welcome": "Welcome", "auth.registered": "Registration successful", "auth.loggedOut": "You have signed out", "auth.noAccount": "No account yet?", "auth.haveAccount": "Already have an account?",
      "err.required": "This field is required", "err.name": "Enter at least 2 letters", "err.phone": "Phone must look like +998 XX XXX XX XX", "err.email": "Invalid email address",
      "err.password": "Password must be at least 8 characters with letters and digits", "err.password2": "Passwords do not match", "err.exists": "An account with this email already exists",
      "err.login": "Wrong email or password", "err.address": "Enter a fuller address (at least 5 characters)", "err.region": "Choose a region", "err.cartEmpty": "Cart is empty",
      "about.title": "About us", "about.text": "KIYBER.UZ is a modern computer hardware store in Uzbekistan. We sell only original products with official warranty and give every customer free advice on choosing and building a PC.",
      "about.f1": "Original products", "about.f1t": "Only from official distributors", "about.f2": "Official warranty", "about.f2t": "From 12 to 36 months",
      "about.f3": "Fast delivery", "about.f3t": "All across Uzbekistan", "about.f4": "Professional assembly", "about.f4t": "We build your gaming PC in 24 hours",
      "contact.title": "Contact", "contact.sub": "Have questions? Get in touch", "contact.phone": "Phone", "contact.email": "Email", "contact.address": "Address",
      "contact.addressText": "Tashkent city", "contact.hours": "Working hours", "contact.hoursText": "Daily 09:00 — 21:00", "contact.telegram": "Message us on Telegram",
      "footer.about": "Premium online store for computers, laptops and components. Original products, official warranty, fast delivery.",
      "footer.catalog": "Catalog", "footer.info": "Information", "footer.contacts": "Contacts", "footer.terms": "Terms of use", "footer.privacy": "Privacy policy", "footer.rights": "All rights reserved.",
      "terms.text": "Prices are shown in UZS and may change. An order becomes valid after the operator confirms it by phone. Please inspect the product on delivery. Warranty terms follow the manufacturer's rules.",
      "privacy.text": "The name, phone and address you enter are used only to deliver your order and are never shared with third parties. Language, theme and cart data are stored only in your browser (LocalStorage).",
      "srv.VALIDATION": "Some fields are filled incorrectly", "srv.ITEMS": "Cart items were not found or are invalid", "srv.STOCK": "Not enough items in stock",
      "srv.RATE_LIMIT": "Too many attempts. Please try again in a few minutes", "srv.CONFIG": "Server is not configured (BOT_TOKEN or CHAT_ID missing)",
      "srv.TELEGRAM": "Could not deliver to Telegram. Please try again later", "srv.METHOD": "Wrong request method", "srv.BAD_JSON": "Malformed request", "srv.SPAM": "Request rejected",
      "img.source": "Image source", "som": "UZS", "close": "Close", "lang": "Language"
    },
    ru: {
      "nav.home": "Главная", "nav.all": "Все компьютеры", "nav.laptops": "Ноутбуки", "nav.gaming": "Игровые ПК",
      "nav.parts": "Комплектующие", "nav.accessories": "Аксессуары", "nav.about": "О нас", "nav.contact": "Контакты",
      "nav.search": "Поиск товара, бренда или модели...", "nav.login": "Войти", "nav.logout": "Выйти", "nav.cart": "Корзина",
      "nav.theme": "Тёмная / светлая тема", "nav.menu": "Меню",
      "hero.badge": "2026 — техника нового поколения", "hero.title1": "Мощные компьютеры.", "hero.title2": "Надёжный магазин.",
      "hero.text": "Игровые ПК, ноутбуки, мониторы и комплектующие — более 240 оригинальных товаров, официальная гарантия и доставка по всему Узбекистану.",
      "hero.cta": "Смотреть каталог", "hero.cta2": "Игровые ПК", "hero.stat1": "товаров", "hero.stat2": "брендов", "hero.stat3": "регионов доставки",
      "cats.title": "Категории", "cats.sub": "Выберите нужный раздел",
      "catalog.title": "Каталог товаров", "catalog.found": "товаров найдено", "catalog.empty": "Ничего не найдено. Попробуйте изменить фильтры.",
      "catalog.more": "Показать ещё", "catalog.reset": "Сбросить фильтры",
      "filter.title": "Фильтры", "filter.category": "Категория", "filter.allCats": "Все категории", "filter.brand": "Бренд", "filter.allBrands": "Все бренды",
      "filter.price": "Цена (сум)", "filter.min": "от", "filter.max": "до", "filter.apply": "Применить", "filter.inStock": "Только в наличии", "filter.discount": "Только со скидкой",
      "sort.label": "Сортировка", "sort.default": "Рекомендуемые", "sort.cheap": "Сначала дешёвые", "sort.expensive": "Сначала дорогие", "sort.new": "Новинки", "sort.popular": "Популярные", "sort.bestseller": "Хиты продаж",
      "group.pc": "Компьютеры", "group.laptop": "Ноутбуки", "group.parts": "Комплектующие", "group.accessory": "Аксессуары",
      "card.details": "Подробнее", "card.add": "В корзину", "card.order": "Заказать", "card.inStock": "В наличии", "card.pcs": "шт.", "card.sold": "продано", "card.added": "Добавлено в корзину", "card.new": "Новинка",
      "card.outOfStock": "Недостаточно на складе",
      "pd.specs": "Характеристики", "pd.desc": "Описание", "pd.qty": "Количество", "pd.availability": "Наличие", "pd.brand": "Бренд", "pd.category": "Категория", "pd.reviews": "отзывов",
      "pd.warranty": "Официальная гарантия 12 месяцев", "pd.delivery": "Доставка по Ташкенту за 24 часа, в регионы за 2–4 дня",
      "cart.title": "Корзина", "cart.empty": "Ваша корзина пуста", "cart.emptySub": "Выберите товар в каталоге", "cart.total": "Итого", "cart.items": "Количество товаров",
      "cart.checkout": "Оформить заказ", "cart.clear": "Очистить корзину", "cart.remove": "Удалить", "cart.removeAsk": "Удалить из корзины?", "cart.yes": "Да, удалить", "cart.no": "Нет",
      "cart.removed": "Товар удалён из корзины", "cart.sum": "Сумма", "cart.unit": "Цена", "cart.maxStock": "Больше нет на складе",
      "order.title": "Оформление заказа", "order.name": "Имя и фамилия", "order.phone": "Номер телефона", "order.region": "Область", "order.chooseRegion": "Выберите область",
      "order.district": "Район или город", "order.address": "Адрес доставки", "order.comment": "Комментарий (необязательно)", "order.items": "Товары заказа",
      "order.confirm": "Подтвердить заказ", "order.sending": "Отправка...", "order.success": "Ваш заказ успешно принят!",
      "order.successSub": "Наш оператор скоро свяжется с вами.", "order.fail": "Заказ не отправлен", "order.failNet": "Нет связи с сервером. Проверьте интернет или попробуйте позже.",
      "order.failLocal": "Заказы отправляются только когда сайт размещён на Vercel (нужен backend /api/order).", "order.number": "Номер заказа", "order.close": "Закрыть",
      "auth.login": "Вход", "auth.register": "Регистрация", "auth.firstName": "Имя", "auth.lastName": "Фамилия", "auth.phone": "Номер телефона", "auth.email": "Email",
      "auth.password": "Пароль", "auth.password2": "Подтвердите пароль", "auth.submitLogin": "Войти", "auth.submitRegister": "Зарегистрироваться",
      "auth.demo": "ДЕМО-РЕЖИМ: аккаунты хранятся только в этом браузере (пароли — в виде хеша SHA-256, не открытым текстом). Для настоящей авторизации нужен backend-сервис (например, Supabase или Firebase Auth).",
      "auth.welcome": "Добро пожаловать", "auth.registered": "Регистрация прошла успешно", "auth.loggedOut": "Вы вышли из аккаунта", "auth.noAccount": "Нет аккаунта?", "auth.haveAccount": "Уже есть аккаунт?",
      "err.required": "Заполните это поле", "err.name": "Введите минимум 2 буквы", "err.phone": "Телефон в формате +998 XX XXX XX XX", "err.email": "Неверный email",
      "err.password": "Пароль: минимум 8 символов, буквы и цифры", "err.password2": "Пароли не совпадают", "err.exists": "Аккаунт с этим email уже существует",
      "err.login": "Неверный email или пароль", "err.address": "Укажите адрес подробнее (минимум 5 символов)", "err.region": "Выберите область", "err.cartEmpty": "Корзина пуста",
      "about.title": "О нас", "about.text": "KIYBER.UZ — современный магазин компьютерной техники в Узбекистане. Мы продаём только оригинальные товары с официальной гарантией и бесплатно консультируем по выбору и сборке ПК.",
      "about.f1": "Оригинальные товары", "about.f1t": "Только от официальных дистрибьюторов", "about.f2": "Официальная гарантия", "about.f2t": "От 12 до 36 месяцев",
      "about.f3": "Быстрая доставка", "about.f3t": "По всему Узбекистану", "about.f4": "Профессиональная сборка", "about.f4t": "Соберём игровой ПК за 24 часа",
      "contact.title": "Контакты", "contact.sub": "Есть вопросы? Свяжитесь с нами", "contact.phone": "Телефон", "contact.email": "Email", "contact.address": "Адрес",
      "contact.addressText": "город Ташкент", "contact.hours": "Время работы", "contact.hoursText": "Ежедневно 09:00 — 21:00", "contact.telegram": "Написать в Telegram",
      "footer.about": "Интернет-магазин премиальных компьютеров, ноутбуков и комплектующих. Оригинальные товары, официальная гарантия, быстрая доставка.",
      "footer.catalog": "Каталог", "footer.info": "Информация", "footer.contacts": "Контакты", "footer.terms": "Условия использования", "footer.privacy": "Политика конфиденциальности", "footer.rights": "Все права защищены.",
      "terms.text": "Цены указаны в сумах и могут меняться. Заказ вступает в силу после подтверждения оператором по телефону. Проверяйте товар при получении. Гарантия — по правилам производителя.",
      "privacy.text": "Имя, телефон и адрес используются только для доставки заказа и не передаются третьим лицам. Язык, тема и корзина хранятся только в вашем браузере (LocalStorage).",
      "srv.VALIDATION": "Некоторые поля заполнены неверно", "srv.ITEMS": "Товары из корзины не найдены или неверны", "srv.STOCK": "Недостаточно товара на складе",
      "srv.RATE_LIMIT": "Слишком много попыток. Попробуйте через несколько минут", "srv.CONFIG": "Сервер не настроен (нет BOT_TOKEN или CHAT_ID)",
      "srv.TELEGRAM": "Не удалось отправить в Telegram. Попробуйте позже", "srv.METHOD": "Неверный метод запроса", "srv.BAD_JSON": "Некорректный запрос", "srv.SPAM": "Запрос отклонён",
      "img.source": "Источник фото", "som": "сум", "close": "Закрыть", "lang": "Язык"
    }
  };

  const CATEGORY_NAMES = {
    "gaming-pc": { uz: "Gaming kompyuterlar", en: "Gaming PCs", ru: "Игровые компьютеры", one: { uz: "Gaming kompyuter", en: "Gaming PC", ru: "Игровой компьютер" } },
    "office-pc": { uz: "Ofis kompyuterlari", en: "Office PCs", ru: "Офисные компьютеры", one: { uz: "Ofis kompyuteri", en: "Office PC", ru: "Офисный компьютер" } },
    "pro-pc": { uz: "Professional kompyuterlar", en: "Workstations", ru: "Рабочие станции", one: { uz: "Ishchi stansiya", en: "Workstation", ru: "Рабочая станция" } },
    "aio": { uz: "All-in-One kompyuterlar", en: "All-in-One PCs", ru: "Моноблоки", one: { uz: "Monoblok", en: "All-in-One PC", ru: "Моноблок" } },
    "mini-pc": { uz: "Mini PC", en: "Mini PCs", ru: "Мини-ПК", one: { uz: "Mini PC", en: "Mini PC", ru: "Мини-ПК" } },
    "mac": { uz: "Mac kompyuterlar", en: "Mac computers", ru: "Компьютеры Mac", one: { uz: "Apple", en: "Apple", ru: "Apple" } },
    "gaming-laptop": { uz: "Gaming noutbuklar", en: "Gaming laptops", ru: "Игровые ноутбуки", one: { uz: "Gaming noutbuk", en: "Gaming laptop", ru: "Игровой ноутбук" } },
    "business-laptop": { uz: "Biznes noutbuklar", en: "Business laptops", ru: "Бизнес-ноутбуки", one: { uz: "Biznes noutbuk", en: "Business laptop", ru: "Бизнес-ноутбук" } },
    "ultrabook": { uz: "Ultrabook noutbuklar", en: "Ultrabooks", ru: "Ультрабуки", one: { uz: "Ultrabook", en: "Ultrabook", ru: "Ультрабук" } },
    "monitor": { uz: "Monitorlar", en: "Monitors", ru: "Мониторы", one: { uz: "Monitor", en: "Monitor", ru: "Монитор" } },
    "gpu": { uz: "Videokartalar", en: "Graphics cards", ru: "Видеокарты", one: { uz: "Videokarta", en: "Graphics card", ru: "Видеокарта" } },
    "cpu": { uz: "Protsessorlar", en: "Processors", ru: "Процессоры", one: { uz: "Protsessor", en: "Processor", ru: "Процессор" } },
    "motherboard": { uz: "Ona platalar", en: "Motherboards", ru: "Материнские платы", one: { uz: "Ona plata", en: "Motherboard", ru: "Материнская плата" } },
    "ram": { uz: "Operativ xotiralar", en: "Memory (RAM)", ru: "Оперативная память", one: { uz: "Operativ xotira", en: "Memory kit", ru: "Оперативная память" } },
    "storage": { uz: "SSD va HDD disklar", en: "SSD & HDD drives", ru: "SSD и HDD накопители", one: { uz: "Disk", en: "Drive", ru: "Накопитель" } },
    "keyboard": { uz: "Klaviaturalar", en: "Keyboards", ru: "Клавиатуры", one: { uz: "Klaviatura", en: "Keyboard", ru: "Клавиатура" } },
    "mouse": { uz: "Sichqonchalar", en: "Mice", ru: "Мыши", one: { uz: "Sichqoncha", en: "Mouse", ru: "Мышь" } },
    "headset": { uz: "Gaming garnituralar", en: "Gaming headsets", ru: "Игровые гарнитуры", one: { uz: "Garnitura", en: "Headset", ru: "Гарнитура" } },
    "case": { uz: "Kompyuter korpuslari", en: "PC cases", ru: "Корпуса", one: { uz: "Korpus", en: "PC case", ru: "Корпус" } },
    "cooling": { uz: "Sovutish tizimlari", en: "Cooling", ru: "Охлаждение", one: { uz: "Sovutgich", en: "Cooler", ru: "Кулер" } }
  };

  const SPEC_LABELS = {
    cpu: { uz: "Protsessor", en: "Processor", ru: "Процессор" }, gpu: { uz: "Videokarta", en: "Graphics", ru: "Видеокарта" },
    ram: { uz: "Operativ xotira", en: "Memory", ru: "Оперативная память" }, ssd: { uz: "Xotira (disk)", en: "Storage", ru: "Накопитель" },
    psu: { uz: "Quvvat bloki", en: "Power supply", ru: "Блок питания" }, os: { uz: "Operatsion tizim", en: "Operating system", ru: "Операционная система" },
    display: { uz: "Ekran", en: "Display", ru: "Экран" }, ports: { uz: "Portlar", en: "Ports", ru: "Порты" }, chip: { uz: "Chip", en: "Chip", ru: "Чип" },
    size: { uz: "Diagonal", en: "Size", ru: "Диагональ" }, resolution: { uz: "Ruxsat", en: "Resolution", ru: "Разрешение" },
    refresh: { uz: "Yangilanish chastotasi", en: "Refresh rate", ru: "Частота обновления" }, panel: { uz: "Matritsa", en: "Panel", ru: "Матрица" },
    vram: { uz: "Video xotira", en: "Video memory", ru: "Видеопамять" }, boost: { uz: "Boost chastota", en: "Boost clock", ru: "Boost-частота" },
    tdp: { uz: "TDP / quvvat", en: "TDP / power", ru: "TDP / мощность" }, cores: { uz: "Yadrolar / oqimlar", en: "Cores / threads", ru: "Ядра / потоки" },
    freq: { uz: "Maks. chastota", en: "Max clock", ru: "Макс. частота" }, socket: { uz: "Soket", en: "Socket", ru: "Сокет" },
    chipset: { uz: "Chipset", en: "Chipset", ru: "Чипсет" }, form: { uz: "Form-faktor", en: "Form factor", ru: "Форм-фактор" },
    memory: { uz: "Xotira slotlari", en: "Memory slots", ru: "Слоты памяти" }, capacity: { uz: "Hajmi", en: "Capacity", ru: "Объём" },
    memtype: { uz: "Turi", en: "Type", ru: "Тип" }, speed: { uz: "Tezligi", en: "Speed", ru: "Частота" }, latency: { uz: "Taymingi", en: "Latency", ru: "Тайминги" },
    interface: { uz: "Interfeys", en: "Interface", ru: "Интерфейс" }, read: { uz: "O'qish tezligi", en: "Read speed", ru: "Скорость чтения" },
    write: { uz: "Yozish tezligi", en: "Write speed", ru: "Скорость записи" }, kbtype: { uz: "Turi", en: "Type", ru: "Тип" },
    switch: { uz: "Kalit (switch)", en: "Switches", ru: "Переключатели" }, connection: { uz: "Ulanish", en: "Connection", ru: "Подключение" },
    layout: { uz: "Raskladka", en: "Layout", ru: "Раскладка" }, sensor: { uz: "Sensor", en: "Sensor", ru: "Сенсор" }, dpi: { uz: "Maks. DPI", en: "Max DPI", ru: "Макс. DPI" },
    weight: { uz: "Og'irligi", en: "Weight", ru: "Вес" }, driver: { uz: "Dinamik", en: "Driver", ru: "Динамик" }, mic: { uz: "Mikrofon", en: "Microphone", ru: "Микрофон" },
    fans: { uz: "Ventilyatorlar", en: "Fans", ru: "Вентиляторы" }, gpulen: { uz: "Maks. videokarta uzunligi", en: "Max GPU length", ru: "Макс. длина видеокарты" },
    material: { uz: "Material", en: "Material", ru: "Материал" }, cooltype: { uz: "Turi", en: "Type", ru: "Тип" }, coolsize: { uz: "O'lchami", en: "Size", ru: "Размер" }, noise: { uz: "Shovqin darajasi", en: "Noise level", ru: "Уровень шума" }
  };

  // Xususiyat qiymatlaridagi o'zbekcha so'zlar tarjimasi
  const VALUE_WORDS = [
    ["Mexanik", "Mechanical", "Механическая"], ["Membrana", "Membrane", "Мембранная"], ["Analog optik", "Analog optical", "Аналоговая оптическая"],
    ["alyuminiy", "aluminium", "алюминий"], ["Alyuminiy", "Aluminium", "Алюминий"], ["Ajraladigan", "Detachable", "Съёмный"], ["Yig'iladigan", "Retractable", "Убирающийся"],
    ["Ichki", "Built-in", "Встроенный"], ["simsiz", "wireless", "беспроводной"], ["tagacha", "max", "макс."], ["ta (o'rnatilgan)", "pre-installed", "предустановлено"],
    ["ta ARGB", "ARGB", "ARGB"], ["Po'lat", "Steel", "Сталь"], ["shisha", "glass", "стекло"], ["Yog'och", "Wood", "Дерево"],
    ["Havo", "Air", "Воздушное"], ["minorali", "towers", "башни"], ["Suyuq", "Liquid", "Жидкостное"], ["Korpus ventilyatori", "Case fan", "Корпусный вентилятор"],
    ["unified", "unified", "unified"]
  ];

  // Tavsif shablonlari. {name} va xususiyat kalitlari ({cpu}, {gpu} ...) qo'yiladi
  const DESC = {
    "gaming-pc": {
      uz: "{name} — zamonaviy o'yinlar va strimlar uchun tayyor gaming kompyuter. {cpu} protsessori va {gpu} videokartasi yuqori FPS beradi, {ram} xotira va {ssd} tezkor disk esa o'yinlarni bir zumda yuklaydi.",
      en: "{name} is a ready-to-play gaming PC for modern games and streaming. The {cpu} processor and {gpu} graphics deliver high FPS, while {ram} of memory and a {ssd} drive load games in seconds.",
      ru: "{name} — готовый игровой компьютер для современных игр и стриминга. Процессор {cpu} и видеокарта {gpu} обеспечивают высокий FPS, а {ram} памяти и накопитель {ssd} загружают игры за секунды."
    },
    "office-pc": {
      uz: "{name} — ofis va o'quv ishlari uchun ishonchli kompyuter. {cpu} protsessori, {ram} operativ xotira va {ssd} disk hujjatlar, brauzer va buxgalteriya dasturlarida tez ishlaydi.",
      en: "{name} is a reliable computer for office and study work. The {cpu}, {ram} of memory and a {ssd} drive keep documents, browsers and accounting software fast.",
      ru: "{name} — надёжный компьютер для офиса и учёбы. Процессор {cpu}, {ram} памяти и накопитель {ssd} быстро справляются с документами, браузером и бухгалтерскими программами."
    },
    "pro-pc": {
      uz: "{name} — 3D, montaj, CAD va sun'iy intellekt vazifalari uchun professional ishchi stansiya. {cpu} va {gpu} og'ir yuklamalarda barqaror ishlaydi.",
      en: "{name} is a professional workstation for 3D, video editing, CAD and AI workloads. The {cpu} and {gpu} stay stable under heavy load.",
      ru: "{name} — профессиональная рабочая станция для 3D, монтажа, CAD и задач ИИ. {cpu} и {gpu} стабильно работают под высокой нагрузкой."
    },
    "aio": {
      uz: "{name} — ekran va kompyuter bitta korpusda. {display} ekran, {cpu} protsessori va {ram} xotira uy va ofis uchun ixcham yechim.",
      en: "{name} combines screen and computer in one body. A {display} display, {cpu} and {ram} of memory make a compact solution for home and office.",
      ru: "{name} — экран и компьютер в одном корпусе. Экран {display}, процессор {cpu} и {ram} памяти — компактное решение для дома и офиса."
    },
    "mini-pc": {
      uz: "{name} — kaftdek kichik, lekin kuchli mini kompyuter. {cpu} protsessori va {ram} xotira bilan ofis, media markaz yoki uy serveri sifatida ishlatish mumkin.",
      en: "{name} is a palm-sized yet powerful mini PC. With the {cpu} and {ram} of memory it works great as an office PC, media center or home server.",
      ru: "{name} — мини-ПК размером с ладонь, но мощный. С процессором {cpu} и {ram} памяти подходит для офиса, медиацентра или домашнего сервера."
    },
    "mac": {
      uz: "{name} — Apple'ning {chip} chipi asosidagi kompyuter. {ram} xotira va {ssd} disk macOS'da tez, sokin va energiya tejamkor ishlashni ta'minlaydi.",
      en: "{name} is built on Apple's {chip} chip. {ram} of memory and a {ssd} drive make macOS fast, quiet and energy efficient.",
      ru: "{name} построен на чипе Apple {chip}. {ram} памяти и накопитель {ssd} обеспечивают быструю, тихую и энергоэффективную работу macOS."
    },
    "gaming-laptop": {
      uz: "{name} — har joyda o'ynash uchun gaming noutbuk. {cpu}, {gpu} va {display} ekran silliq va tiniq tasvir beradi.",
      en: "{name} is a gaming laptop for playing anywhere. The {cpu}, {gpu} and a {display} screen deliver smooth, sharp visuals.",
      ru: "{name} — игровой ноутбук, чтобы играть где угодно. {cpu}, {gpu} и экран {display} дают плавную и чёткую картинку."
    },
    "business-laptop": {
      uz: "{name} — ish uchun ishonchli biznes noutbuk. {cpu} protsessori, {ram} xotira va {display} ekran kun bo'yi samarali ishlash imkonini beradi.",
      en: "{name} is a dependable business laptop. The {cpu}, {ram} of memory and a {display} screen keep you productive all day.",
      ru: "{name} — надёжный бизнес-ноутбук. Процессор {cpu}, {ram} памяти и экран {display} позволяют продуктивно работать весь день."
    },
    "ultrabook": {
      uz: "{name} — yengil va yupqa premium ultrabook. {cpu}, {ram} xotira va {display} ekran safarda ham yuqori unumdorlik beradi.",
      en: "{name} is a thin and light premium ultrabook. The {cpu}, {ram} of memory and a {display} screen keep you productive on the go.",
      ru: "{name} — тонкий и лёгкий премиальный ультрабук. {cpu}, {ram} памяти и экран {display} — высокая производительность в дороге."
    },
    "monitor": {
      uz: "{name} — {size} diagonalli, {resolution} ruxsatli monitor. {refresh} chastota va {panel} matritsa o'yin va ish uchun tiniq tasvir beradi.",
      en: "{name} is a {size} monitor with {resolution} resolution. A {refresh} refresh rate and {panel} panel give a crisp picture for gaming and work.",
      ru: "{name} — монитор {size} с разрешением {resolution}. Частота {refresh} и матрица {panel} дают чёткое изображение для игр и работы."
    },
    "gpu": {
      uz: "{name} — {chip} asosidagi videokarta. {vram} video xotira va {boost} chastota yuqori sozlamalarda o'yin va render uchun mo'ljallangan.",
      en: "{name} is a graphics card based on {chip}. {vram} of video memory and a {boost} boost clock are built for high-settings gaming and rendering.",
      ru: "{name} — видеокарта на базе {chip}. {vram} видеопамяти и частота {boost} рассчитаны на игры на высоких настройках и рендеринг."
    },
    "cpu": {
      uz: "{name} protsessori — {cores} yadro/oqim, {freq} gacha chastota va {socket} soket. O'yin va ko'p vazifali ishlar uchun kuchli tanlov.",
      en: "{name} processor — {cores} cores/threads, up to {freq} and {socket} socket. A strong choice for gaming and multitasking.",
      ru: "Процессор {name} — {cores} ядер/потоков, до {freq}, сокет {socket}. Отличный выбор для игр и многозадачности."
    },
    "motherboard": {
      uz: "{name} — {socket} soketli, {chipset} chipsetli {form} ona plata. {memory} slotlari bilan kelajakdagi yangilanishlarga tayyor.",
      en: "{name} is a {form} motherboard with {socket} socket and {chipset} chipset. {memory} slots make it ready for future upgrades.",
      ru: "{name} — материнская плата {form} с сокетом {socket} и чипсетом {chipset}. Слоты {memory} готовы к будущим апгрейдам."
    },
    "ram": {
      uz: "{name} — {capacity} hajmli {memtype} operativ xotira to'plami. {speed} tezlik va {latency} tayming o'yin va ish dasturlarini tezlashtiradi.",
      en: "{name} is a {capacity} {memtype} memory kit. {speed} speed and {latency} latency speed up games and work apps.",
      ru: "{name} — комплект памяти {memtype} объёмом {capacity}. Частота {speed} и тайминги {latency} ускоряют игры и рабочие программы."
    },
    "storage": {
      uz: "{name} — {capacity} hajmli disk ({interface}). O'qish tezligi {read}, yozish tezligi {write}.",
      en: "{name} is a {capacity} drive ({interface}). Read speed {read}, write speed {write}.",
      ru: "{name} — накопитель {capacity} ({interface}). Скорость чтения {read}, записи {write}."
    },
    "keyboard": {
      uz: "{name} — {kbtype} klaviatura, {switch} kalitlari va {connection} ulanishi bilan. Yozish va o'yinda aniq va qulay.",
      en: "{name} — {kbtype} keyboard with {switch} switches and {connection} connection. Precise and comfortable for typing and gaming.",
      ru: "{name} — клавиатура ({kbtype}) с переключателями {switch} и подключением {connection}. Точная и удобная для набора и игр."
    },
    "mouse": {
      uz: "{name} — {sensor} sensorli, {dpi} gacha aniqlikdagi sichqoncha. Og'irligi {weight}, ulanish: {connection}.",
      en: "{name} — a mouse with the {sensor} sensor and up to {dpi}. Weight {weight}, connection: {connection}.",
      ru: "{name} — мышь с сенсором {sensor} и разрешением до {dpi}. Вес {weight}, подключение: {connection}."
    },
    "headset": {
      uz: "{name} — {driver} dinamikli gaming garnitura. Ulanish: {connection}, mikrofon: {mic}. Uzoq o'yinlarda ham qulay.",
      en: "{name} is a gaming headset with {driver} drivers. Connection: {connection}, mic: {mic}. Comfortable for long sessions.",
      ru: "{name} — игровая гарнитура с динамиками {driver}. Подключение: {connection}, микрофон: {mic}. Удобна в долгих сессиях."
    },
    "case": {
      uz: "{name} — {form} korpus. Ventilyatorlar: {fans}, videokarta uzunligi {gpulen} gacha. Yaxshi havo oqimi va chiroyli ko'rinish.",
      en: "{name} is a {form} case. Fans: {fans}, GPU length up to {gpulen}. Great airflow and clean looks.",
      ru: "{name} — корпус {form}. Вентиляторы: {fans}, длина видеокарты до {gpulen}. Отличный воздушный поток и стильный вид."
    },
    "cooling": {
      uz: "{name} — sovutish tizimi ({cooltype}), o'lchami {coolsize}. Shovqin darajasi {noise} — kuchli va sokin sovutish.",
      en: "{name} — {cooltype} cooling, size {coolsize}. Noise level {noise} — strong and quiet cooling.",
      ru: "{name} — охлаждение ({cooltype}), размер {coolsize}. Уровень шума {noise} — мощно и тихо."
    }
  };

  const DESC_EXTRA = {
    uz: "Mahsulot original, rasmiy kafolat bilan. Buyurtmadan so'ng operatorimiz qo'ng'iroq qilib tasdiqlaydi va yetkazib berish vaqtini kelishib oladi.",
    en: "The product is original and comes with an official warranty. After you order, our operator will call to confirm and agree on a delivery time.",
    ru: "Товар оригинальный, с официальной гарантией. После заказа оператор позвонит для подтверждения и согласует время доставки."
  };

  const REGIONS = [
    { uz: "Toshkent shahri", en: "Tashkent city", ru: "г. Ташкент" }, { uz: "Toshkent viloyati", en: "Tashkent region", ru: "Ташкентская область" },
    { uz: "Andijon viloyati", en: "Andijan region", ru: "Андижанская область" }, { uz: "Buxoro viloyati", en: "Bukhara region", ru: "Бухарская область" },
    { uz: "Farg'ona viloyati", en: "Fergana region", ru: "Ферганская область" }, { uz: "Jizzax viloyati", en: "Jizzakh region", ru: "Джизакская область" },
    { uz: "Xorazm viloyati", en: "Khorezm region", ru: "Хорезмская область" }, { uz: "Namangan viloyati", en: "Namangan region", ru: "Наманганская область" },
    { uz: "Navoiy viloyati", en: "Navoi region", ru: "Навоийская область" }, { uz: "Qashqadaryo viloyati", en: "Kashkadarya region", ru: "Кашкадарьинская область" },
    { uz: "Samarqand viloyati", en: "Samarkand region", ru: "Самаркандская область" }, { uz: "Sirdaryo viloyati", en: "Syrdarya region", ru: "Сырдарьинская область" },
    { uz: "Surxondaryo viloyati", en: "Surkhandarya region", ru: "Сурхандарьинская область" }, { uz: "Qoraqalpog'iston Respublikasi", en: "Republic of Karakalpakstan", ru: "Республика Каракалпакстан" }
  ];

  const DATA = { UI, CATEGORY_NAMES, SPEC_LABELS, VALUE_WORDS, DESC, DESC_EXTRA, REGIONS, LANGS: ["uz", "en", "ru"] };
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
  else root.KIYBER_I18N = DATA;
})(typeof window !== "undefined" ? window : globalThis);
