// Укажите реальный номер WhatsApp заведения без "+" (например: 996700123456)
const WHATSAPP_PHONE = '996700000000';
const CURRENCY = 'с';

const REAL_PHOTO_PRESETS = {
  beshbarmak: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
  kuurdak: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80',
  plov: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80',
  lagman: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
  manty: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=900&q=80',
  kebab: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
  soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80',
  breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=80',
  shakshuka: 'https://images.unsplash.com/photo-1590412227232-518513e788fa?auto=format&fit=crop&w=900&q=80',
  pancakes: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=80',
  sandwich: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80',
  salad: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
  caesar: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=900&q=80',
  schnitzel: 'https://images.unsplash.com/photo-1599921841143-819065a55cc6?auto=format&fit=crop&w=900&q=80',
  fish: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80',
  pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  fries: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
  tea: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80',
  coffee: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  iced_coffee: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80',
  lemonade: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80',
  milkshake: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80',
  soda: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=900&q=80',
  samsa: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80'
};

const MENU_SECTIONS = [
  {
    id: 'eastern',
    title: 'Восточные блюда',
    items: [
      { id: 'ea1', name: 'Бешбармак', tag: 'Хит', desc: 'Мясо конины, чучук, лук и тесто, сваренное в мясном бульоне', price: 450, img: 'images/beshbarmak.jpg', fallback: REAL_PHOTO_PRESETS.beshbarmak },
      { id: 'ea2', name: 'Куурдак из курицы', desc: 'Мясо курицы с картофелем и помидорами черри, подаётся со свежим луком', price: 480, img: 'images/kuurdak-chicken.jpg', fallback: REAL_PHOTO_PRESETS.kuurdak },
      { id: 'ea3', name: 'Куурдак из говядины', tag: 'На казане', desc: 'Говядина, тушёная в казане с картофелем и свежим луком', price: 580, checkPrice: true, img: 'images/kuurdak-beef.jpg', fallback: REAL_PHOTO_PRESETS.kuurdak },
      { id: 'ea4', name: 'Плов', tag: 'Классика', desc: 'Рис, свежая морковь и томлёная говядина', price: 350, img: 'images/plov.jpg', fallback: REAL_PHOTO_PRESETS.plov },
      { id: 'ea5', name: 'Гюро ганфан', desc: 'Отварной рис с особым мясным соусом-подливой (сай), крупно нарезанными овощами и мясом', price: 380, checkPrice: true, img: 'images/gyuro-ganfan.jpg', fallback: REAL_PHOTO_PRESETS.plov },
      { id: 'ea6', name: 'Манты с говядиной (5 шт.)', tag: 'Ручная лепка', desc: 'Традиционные манты ручной лепки с мясом, луком и специями', price: 380, img: 'images/manty-meat.jpg', fallback: REAL_PHOTO_PRESETS.manty },
      { id: 'ea7', name: 'Манты с картошкой', desc: 'Традиционные манты с мясом, картошкой, луком и специями', price: 320, img: 'images/manty-potato.jpg', fallback: REAL_PHOTO_PRESETS.manty },
      { id: 'ea8', name: 'Манты жареные (5 шт.)', desc: 'Обжаренные манты до румяной корочки', price: 400, img: 'images/manty-fried.jpg', fallback: REAL_PHOTO_PRESETS.manty },
      { id: 'ea9', name: 'Казан-кебаб с курицей', desc: 'Мясо курицы с рисом, луком, помидорами черри и специями', price: 440, checkPrice: true, img: 'images/kazan-kebab-chicken.jpg', fallback: REAL_PHOTO_PRESETS.kebab },
      { id: 'ea10', name: 'Казан-кебаб с говядиной', desc: 'Нарезанная говядина с рисом, помидорами черри и специями', price: 480, checkPrice: true, img: 'images/kazan-kebab-beef.jpg', fallback: REAL_PHOTO_PRESETS.kebab },
      { id: 'ea11', name: 'Мушуру с гарниром', desc: 'Мясо говядины, рис, овощи с чесноком и зеленью', price: 390, img: 'images/mushuru.jpg', fallback: REAL_PHOTO_PRESETS.kebab },
      { id: 'ea12', name: 'Фри с курицей', desc: 'Куриное филе, картофель фри и сладкий перец с томатным соусом', price: 380, img: 'images/fries-chicken.jpg', fallback: REAL_PHOTO_PRESETS.fries },
      { id: 'ea13', name: 'Фри с мясом', desc: 'Обжаренные кусочки говядины со сладким перцем, луком и картофелем фри', price: 420, img: 'images/fries-beef.jpg', fallback: REAL_PHOTO_PRESETS.fries }
    ]
  },
  {
    id: 'soups-lagman',
    title: 'Супы и лагман',
    items: [
      { id: 'sp1', name: 'Шорпо из говядины', desc: 'Наваристый бульон с мясом, картошкой, морковью, зеленью и специями', price: 360, img: 'images/shorpo.jpg', fallback: REAL_PHOTO_PRESETS.soup },
      { id: 'sp2', name: 'Фирменный суп', tag: 'Фирменное', desc: 'Наваристый бульон с говядиной, яйцом, фасолью, нутом, машем, специями, чесноком и зеленью', price: 380, img: 'images/signature-soup.jpg', fallback: REAL_PHOTO_PRESETS.soup },
      { id: 'sp3', name: 'Борщ со сметаной', desc: 'Классический борщ с мясом, капустой, картошкой и овощами, подаётся со сметаной', price: 320, img: 'images/borsch.jpg', fallback: REAL_PHOTO_PRESETS.soup },
      { id: 'sp4', name: 'Мясо по-казахски', desc: 'Тонко нарезанная говядина, плоское тесто с бульоном со специями', price: 350, img: 'images/kazakh-meat.jpg', fallback: REAL_PHOTO_PRESETS.beshbarmak },
      { id: 'sp5', name: 'Мастава', desc: 'Мясо говядины, рис, овощи с чесноком и зеленью', price: 320, img: 'images/mastava.jpg', fallback: REAL_PHOTO_PRESETS.soup },
      { id: 'sp6', name: 'Мампар', desc: 'Бульон с мелко нарезанным тестом, кусочками говядины, чесноком и зеленью', price: 320, checkPrice: true, img: 'images/mampar.jpg', fallback: REAL_PHOTO_PRESETS.soup },
      { id: 'sp7', name: 'Чучвара', desc: 'Бульон с мелко завернутым тестом, кусочками говядины, чесноком и зеленью', price: 320, checkPrice: true, img: 'images/chuchvara.jpg', fallback: REAL_PHOTO_PRESETS.soup },
      { id: 'sp8', name: 'Пельмени с бульоном', desc: 'Пельмени ручной лепки из сочной говядины в наваристом бульоне с зеленью', price: 320, checkPrice: true, img: 'images/pelmeni-soup.jpg', fallback: REAL_PHOTO_PRESETS.soup },
      { id: 'sp9', name: 'Гюро лагман', tag: 'Тянутая лапша', desc: 'Лапша ручного приготовления, мясо говядины, сладкий перец и сельдерей в бульоне', price: 390, img: 'images/gyuro-lagman.jpg', fallback: REAL_PHOTO_PRESETS.lagman },
      { id: 'sp10', name: 'Жидкий лагман', desc: 'Варёная лапша ручного приготовления, мясо говядины, сладкий перец и сельдерей в бульоне', price: 380, img: 'images/liquid-lagman.jpg', fallback: REAL_PHOTO_PRESETS.lagman },
      { id: 'sp11', name: 'Босо лагман', tag: 'Жареный', desc: 'Жареная лапша ручного приготовления, мясо говядины, сладкий перец и капуста басай', price: 390, checkPrice: true, img: 'images/boso-lagman.jpg', fallback: REAL_PHOTO_PRESETS.lagman }
    ]
  },
  {
    id: 'breakfasts',
    title: 'Завтраки (08:00–12:00)',
    items: [
      { id: 'br1', name: 'Фирменный завтрак', tag: '08:00–12:00', desc: 'Яйца 2 шт., картофель фри, огурцы, помидоры, сосиски, кетчуп, рулеты из лаваша', price: 360, img: 'images/breakfast-signature.jpg', fallback: REAL_PHOTO_PRESETS.breakfast },
      { id: 'br2', name: 'Английский завтрак', desc: 'Яйцо 2 шт., сосиски, тостерный хлеб, картошка по-деревенски, огурцы, черри, кетчуп', price: 380, img: 'images/breakfast-english.jpg', fallback: REAL_PHOTO_PRESETS.breakfast },
      { id: 'br3', name: 'Шакшука', desc: 'Яйца, сыр моцарелла, болгарский перец, лук, помидоры', price: 290, img: 'images/shakshuka.jpg', fallback: REAL_PHOTO_PRESETS.shakshuka },
      { id: 'br4', name: 'Яичница с сосисками', desc: 'Классическая яичница с сосисками', price: 180, img: 'images/eggs-sausages.jpg', fallback: REAL_PHOTO_PRESETS.breakfast },
      { id: 'br5', name: 'Яичница с колбасой', desc: 'Классическая яичница с колбасой', price: 180, img: 'images/eggs-ham.jpg', fallback: REAL_PHOTO_PRESETS.breakfast },
      { id: 'br6', name: 'Блины со сметаной', desc: 'Тонкие блины со сметаной', price: 160, img: 'images/blini-sourcream.jpg', fallback: REAL_PHOTO_PRESETS.pancakes },
      { id: 'br7', name: 'Блины с творогом', desc: 'Тонкие блины с творожной начинкой', price: 180, img: 'images/blini-curd.jpg', fallback: REAL_PHOTO_PRESETS.pancakes },
      { id: 'br8', name: 'Клаб сендвич с курицей', desc: 'Хрустящий тост с курицей, овощами и соусом', price: 150, checkPrice: true, img: 'images/club-chicken.jpg', fallback: REAL_PHOTO_PRESETS.sandwich },
      { id: 'br9', name: 'Клаб сендвич с колбасой', desc: 'Хрустящий тост с колбасой, овощами и соусом', price: 150, checkPrice: true, img: 'images/club-sausage.jpg', fallback: REAL_PHOTO_PRESETS.sandwich },
      { id: 'br10', name: 'Каша манная', desc: 'Горячая манная каша', price: 170, img: 'images/porridge-semolina.jpg', fallback: REAL_PHOTO_PRESETS.pancakes },
      { id: 'br11', name: 'Каша рисовая', desc: 'Горячая рисовая каша', price: 170, img: 'images/porridge-rice.jpg', fallback: REAL_PHOTO_PRESETS.pancakes }
    ]
  },
  {
    id: 'salads',
    title: 'Салаты',
    items: [
      { id: 'sl1', name: 'Баклажан в кисло-сладком соусе', tag: 'Хрустящий', desc: 'Баклажан, кунжут, унаги, кисло-сладкий соус', price: 380, img: 'images/salad-eggplant.jpg', fallback: REAL_PHOTO_PRESETS.salad },
      { id: 'sl2', name: 'Фунчоза с мясом', desc: 'Фунчоза, говядина в маринаде китайка, перец болгарский, лук, соевый соус', price: 380, img: 'images/salad-funchoza.jpg', fallback: REAL_PHOTO_PRESETS.salad },
      { id: 'sl3', name: 'Китайский салат острый с мясом', desc: 'Говядина в маринаде китайка, помидоры, огурцы, перец полугорький, кунжут, соевый соус, зелень', price: 390, img: 'images/salad-spicy-meat.jpg', fallback: REAL_PHOTO_PRESETS.salad },
      { id: 'sl4', name: 'Цезарь с курицей', desc: 'Куриное филе, черри, перепелиные яйца 2 шт., тостерный хлеб, пармезан, листья салата, соус Цезарь', price: 380, img: 'images/salad-caesar.jpg', fallback: REAL_PHOTO_PRESETS.caesar },
      { id: 'sl5', name: 'Свежий салат', desc: 'Помидоры, огурцы, перец болгарский, лук, листья салата, оливковое масло', price: 260, img: 'images/salad-fresh.jpg', fallback: REAL_PHOTO_PRESETS.salad },
      { id: 'sl6', name: 'Греческий салат', desc: 'Свежие овощи, маслины и сыр фета с заправкой', price: 290, img: 'images/salad-greek.jpg', fallback: REAL_PHOTO_PRESETS.salad },
      { id: 'sl7', name: 'Свекольный салат с рукколой', desc: 'Запечённая свёкла со свежей рукколой и заправкой', price: 380, img: 'images/salad-beetroot.jpg', fallback: REAL_PHOTO_PRESETS.salad },
      { id: 'sl8', name: 'Шакарап', desc: 'Тонко нарезанные спелые томаты с луком', price: 180, img: 'images/salad-shakarap.jpg', fallback: REAL_PHOTO_PRESETS.salad }
    ]
  },
  {
    id: 'european',
    title: 'Европейские блюда',
    items: [
      { id: 'eu1', name: 'Шницель с курицей', desc: 'Куриное филе с картошкой, сливками, помидорами черри и рукколой', price: 380, img: 'images/schnitzel.jpg', fallback: REAL_PHOTO_PRESETS.schnitzel },
      { id: 'eu2', name: 'Фрикасе с гарниром', desc: 'Нежное мясо в соусе с рисом, овощами, чесноком и зеленью', price: 350, img: 'images/fricassee.jpg', fallback: REAL_PHOTO_PRESETS.schnitzel },
      { id: 'eu3', name: 'Кесадилья с курицей', desc: 'Куриное филе с картофелем, сливками, помидорами черри и рукколой', price: 380, img: 'images/quesadilla.jpg', fallback: REAL_PHOTO_PRESETS.schnitzel },
      { id: 'eu4', name: 'Курица в кисло-сладком соусе', desc: 'Куриное филе в ароматном кисло-сладком соусе', price: 380, img: 'images/chicken-sweet-sour.jpg', fallback: REAL_PHOTO_PRESETS.schnitzel },
      { id: 'eu5', name: 'Курица в сливочном соусе', desc: 'Нежное куриное филе в сливочном соусе', price: 380, img: 'images/chicken-creamy.jpg', fallback: REAL_PHOTO_PRESETS.schnitzel },
      { id: 'eu6', name: 'Форель запечённая / Рататуй', tag: 'Рыба', desc: 'Форель с рисом, апельсином, лимоном и сливочным соусом с зеленью', price: 460, img: 'images/trout-rice.jpg', fallback: REAL_PHOTO_PRESETS.fish },
      { id: 'eu7', name: 'Котлета с гарниром', desc: 'Сочная домашняя котлета с гарниром', price: 310, img: 'images/cutlet.jpg', fallback: REAL_PHOTO_PRESETS.schnitzel },
      { id: 'eu8', name: 'Жареные пельмени', desc: 'Классические пельмени, обжаренные на сковороде', price: 400, img: 'images/fried-pelmeni.jpg', fallback: REAL_PHOTO_PRESETS.manty },
      { id: 'eu9', name: 'Пельмени под сыром', desc: 'Пельмени, запечённые под сырной шапкой', price: 350, img: 'images/pelmeni-cheese.jpg', fallback: REAL_PHOTO_PRESETS.manty }
    ]
  },
  {
    id: 'pizza',
    title: 'Пицца',
    items: [
      { id: 'pz1', name: 'Пицца Маргарита (30 см)', desc: 'Томатный соус, моцарелла и базилик, диаметр 30 см', price: 500, img: 'images/pizza-margarita-30.jpg', fallback: REAL_PHOTO_PRESETS.pizza },
      { id: 'pz2', name: 'Пицца Маргарита (40 см)', desc: 'Томатный соус, моцарелла и базилик, диаметр 40 см', price: 600, img: 'images/pizza-margarita-40.jpg', fallback: REAL_PHOTO_PRESETS.pizza },
      { id: 'pz3', name: 'Пицца Пепперони (30 см)', desc: 'Пикантная пепперони и тянущийся сыр, диаметр 30 см', price: 550, img: 'images/pizza-pepperoni-30.jpg', fallback: REAL_PHOTO_PRESETS.pizza },
      { id: 'pz4', name: 'Пицца Пепперони (40 см)', desc: 'Пикантная пепперони и тянущийся сыр, диаметр 40 см', price: 650, img: 'images/pizza-pepperoni-40.jpg', fallback: REAL_PHOTO_PRESETS.pizza },
      { id: 'pz5', name: 'Пицца Мясная (30 см)', desc: 'Сытная мясная начинка и моцарелла, диаметр 30 см', price: 550, img: 'images/pizza-meat-30.jpg', fallback: REAL_PHOTO_PRESETS.pizza },
      { id: 'pz6', name: 'Пицца Мясная (40 см)', desc: 'Сытная мясная начинка и моцарелла, диаметр 40 см', price: 650, img: 'images/pizza-meat-40.jpg', fallback: REAL_PHOTO_PRESETS.pizza },
      { id: 'pz7', name: 'Пицца Куриная (30 см)', desc: 'Нежное куриное филе, соус и сыр, диаметр 30 см', price: 500, img: 'images/pizza-chicken-30.jpg', fallback: REAL_PHOTO_PRESETS.pizza },
      { id: 'pz8', name: 'Пицца Куриная (40 см)', desc: 'Нежное куриное филе, соус и сыр, диаметр 40 см', price: 600, img: 'images/pizza-chicken-40.jpg', fallback: REAL_PHOTO_PRESETS.pizza }
    ]
  },
  {
    id: 'sides-company',
    title: 'Гарниры и на компанию',
    items: [
      { id: 'sd1', name: 'Картофель фри', desc: 'Хрустящий золотистый картофель фри', price: 180, img: 'images/side-fries.jpg', fallback: REAL_PHOTO_PRESETS.fries },
      { id: 'sd2', name: 'Варёный рис', desc: 'Рассыпчатый отварной рис', price: 120, img: 'images/side-rice.jpg', fallback: REAL_PHOTO_PRESETS.plov },
      { id: 'sd3', name: 'Гречка', desc: 'Классическая отварная гречка', price: 120, img: 'images/side-buckwheat.jpg', fallback: REAL_PHOTO_PRESETS.plov },
      { id: 'sd4', name: 'Картофельное пюре', desc: 'Нежное сливочное картофельное пюре', price: 120, img: 'images/side-mash.jpg', fallback: REAL_PHOTO_PRESETS.fries },
      { id: 'sd5', name: 'Сложный гарнир', desc: 'Ассорти: рис, гречка и картофельное пюре', price: 250, img: 'images/side-mix.jpg', fallback: REAL_PHOTO_PRESETS.fries },
      { id: 'sd6', name: 'Сырные палочки', desc: 'Хрустящие палочки с тянущимся сыром', price: 250, img: 'images/cheese-sticks.jpg', fallback: REAL_PHOTO_PRESETS.fries },
      { id: 'sd7', name: 'Куриные наггетсы', desc: 'Хрустящие куриные наггетсы', price: 280, img: 'images/nuggets.jpg', fallback: REAL_PHOTO_PRESETS.fries },
      { id: 'sd8', name: 'Картофель по-деревенски', desc: 'Запечённые дольки картофеля со специями', price: 210, img: 'images/country-potatoes.jpg', fallback: REAL_PHOTO_PRESETS.fries },
      { id: 'sd9', name: 'Плов на компанию (3,2 кг)', tag: 'На компанию', desc: 'Большое блюдо на компанию, выход 3,2 кг', price: 2500, checkPrice: true, img: 'images/company-plov.jpg', fallback: REAL_PHOTO_PRESETS.plov },
      { id: 'sd10', name: 'Бешбармак на компанию (2,0 кг)', tag: 'На компанию', desc: 'Праздничная подача на компанию, выход 2,0 кг', price: 2400, img: 'images/company-beshbarmak.jpg', fallback: REAL_PHOTO_PRESETS.beshbarmak },
      { id: 'sd11', name: 'Куурдак баранина (2,1 кг)', tag: 'На компанию', desc: 'Большая порция куурдака из баранины, выход 2,1 кг', price: 3200, img: 'images/company-kuurdak-lamb.jpg', fallback: REAL_PHOTO_PRESETS.kuurdak },
      { id: 'sd12', name: 'Куурдак говядина (2,1 кг)', tag: 'На компанию', desc: 'Большая порция куурдака из говядины, выход 2,1 кг', price: 3200, img: 'images/company-kuurdak-beef.jpg', fallback: REAL_PHOTO_PRESETS.kuurdak }
    ]
  },
  {
    id: 'hot-drinks',
    title: 'Чай и кофе',
    items: [
      { id: 'hd1', name: 'Чёрный чай', desc: 'Классический заварной чёрный чай', price: 100, img: 'images/tea-black.jpg', fallback: REAL_PHOTO_PRESETS.tea },
      { id: 'hd2', name: 'Зелёный чай', desc: 'Классический заварной зелёный чай', price: 100, img: 'images/tea-green.jpg', fallback: REAL_PHOTO_PRESETS.tea },
      { id: 'hd3', name: 'Ташкентский чай', desc: 'Ароматный фирменный чай с цитрусами и мятой', price: 250, img: 'images/tea-tashkent.jpg', fallback: REAL_PHOTO_PRESETS.tea },
      { id: 'hd4', name: 'Ягодный чай', desc: 'Насыщенный чай со спелыми ягодами', price: 250, img: 'images/tea-berry.jpg', fallback: REAL_PHOTO_PRESETS.tea },
      { id: 'hd5', name: 'Имбирный чай', desc: 'Согревающий чай с корнем имбиря и лимоном', price: 250, img: 'images/tea-ginger.jpg', fallback: REAL_PHOTO_PRESETS.tea },
      { id: 'hd6', name: 'Добавка к чаю (Мёд / Молоко / Мята / Лимон)', desc: 'Укажите нужную добавку в комментарии к заказу', price: 40, img: 'images/tea-addon.jpg', fallback: REAL_PHOTO_PRESETS.tea },
      { id: 'hd7', name: 'Капучино', desc: 'Эспрессо с нежной молочной пенкой', price: 190, checkPrice: true, img: 'images/cappuccino.jpg', fallback: REAL_PHOTO_PRESETS.coffee },
      { id: 'hd8', name: 'Латте', desc: 'Мягкий кофейно-молочный напиток', price: 190, checkPrice: true, img: 'images/latte.jpg', fallback: REAL_PHOTO_PRESETS.coffee },
      { id: 'hd9', name: 'Американо', desc: 'Классический чёрный кофе', price: 170, checkPrice: true, img: 'images/americano.jpg', fallback: REAL_PHOTO_PRESETS.coffee },
      { id: 'hd10', name: 'Эспрессо', desc: 'Насыщенный шот кофе', price: 150, checkPrice: true, img: 'images/espresso.jpg', fallback: REAL_PHOTO_PRESETS.coffee },
      { id: 'hd11', name: 'Кофе 3в1', desc: 'Быстрый растворимый кофе 3в1', price: 60, img: 'images/coffee-3in1.jpg', fallback: REAL_PHOTO_PRESETS.coffee },
      { id: 'hd12', name: 'Айс капучино', desc: 'Освежающий холодный капучино со льдом', price: 180, img: 'images/ice-cappuccino.jpg', fallback: REAL_PHOTO_PRESETS.iced_coffee },
      { id: 'hd13', name: 'Айс латте', desc: 'Холодный молочный латте со льдом', price: 180, img: 'images/ice-latte.jpg', fallback: REAL_PHOTO_PRESETS.iced_coffee },
      { id: 'hd14', name: 'Айс американо', desc: 'Охлаждённый чёрный кофе со льдом', price: 180, img: 'images/ice-americano.jpg', fallback: REAL_PHOTO_PRESETS.iced_coffee }
    ]
  },
  {
    id: 'cold-drinks-bakery',
    title: 'Лимонады, напитки и выпечка',
    items: [
      { id: 'cd1', name: 'Лимонад Манго-ананас (0,4 л)', desc: 'Освежающий тропический лимонад 0,4 л', price: 210, img: 'images/lem-mango-pine-04.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd2', name: 'Лимонад Манго-ананас (1,0 л)', desc: 'Кувшин тропического лимонада 1,0 л', price: 350, img: 'images/lem-mango-pine-10.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd3', name: 'Лимонад Манго-маракуйя (0,4 л)', desc: 'Яркий лимонад манго-маракуйя 0,4 л', price: 210, img: 'images/lem-mango-maracuja-04.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd4', name: 'Лимонад Манго-маракуйя (1,0 л)', desc: 'Кувшин лимонада манго-маракуйя 1,0 л', price: 350, img: 'images/lem-mango-maracuja-10.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd5', name: 'Мохито классический (0,4 л)', desc: 'Свежая мята, лайм и лёд, 0,4 л', price: 210, img: 'images/mojito-classic-04.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd6', name: 'Мохито классический (1,0 л)', desc: 'Кувшин классического мохито 1,0 л', price: 350, img: 'images/mojito-classic-10.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd7', name: 'Мохито клубничный (0,4 л)', desc: 'Клубничный освежающий мохито 0,4 л', price: 210, img: 'images/mojito-strawberry-04.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd8', name: 'Мохито клубничный (1,0 л)', desc: 'Кувшин клубничного мохито 1,0 л', price: 350, img: 'images/mojito-strawberry-10.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd9', name: 'Лимонад Ягодный микс (0,4 л)', desc: 'Лимонад из лесных и садовых ягод 0,4 л', price: 210, img: 'images/lem-berry-04.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd10', name: 'Лимонад Ягодный микс (1,0 л)', desc: 'Кувшин ягодного лимонада 1,0 л', price: 350, img: 'images/lem-berry-10.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'cd11', name: 'Милкшейк (Банановый / Ванильный / Клубничный / Шоколадный)', desc: 'Густой молочный коктейль — укажите вкус в комментарии', price: 280, img: 'images/milkshake.jpg', fallback: REAL_PHOTO_PRESETS.milkshake },
      { id: 'cd12', name: 'Kinza 320 мл (Cola / Orange / Citrus)', desc: 'Прохладительный напиток в банке 320 мл', price: 90, img: 'images/kinza.jpg', fallback: REAL_PHOTO_PRESETS.soda },
      { id: 'cd13', name: 'Ретро кола 1 л', desc: 'Газированный напиток 1,0 л', price: 100, img: 'images/retro-cola.jpg', fallback: REAL_PHOTO_PRESETS.soda },
      { id: 'cd14', name: 'Мин. вода с газом', desc: 'Минеральная газированная вода', price: 80, img: 'images/water-gas.jpg', fallback: REAL_PHOTO_PRESETS.soda },
      { id: 'cd15', name: 'Мин. вода без газа', desc: 'Минеральная негазированная вода', price: 60, img: 'images/water-still.jpg', fallback: REAL_PHOTO_PRESETS.soda },
      { id: 'cd16', name: 'Компот', desc: 'Домашний освежающий компот', price: 100, img: 'images/kompot.jpg', fallback: REAL_PHOTO_PRESETS.lemonade },
      { id: 'bk1', name: 'Самса с курицей', desc: 'Свежая слоёная самса с курицей из печи', price: 80, img: 'images/samsa-chicken.jpg', fallback: REAL_PHOTO_PRESETS.samsa },
      { id: 'bk2', name: 'Самса с мясом', desc: 'Свежая слоёная самса с сочным мясом', price: 100, img: 'images/samsa-meat.jpg', fallback: REAL_PHOTO_PRESETS.samsa },
      { id: 'bk3', name: 'Лепёшка', desc: 'Свежая тандырная лепёшка', price: 40, img: 'images/lepeshka.jpg', fallback: REAL_PHOTO_PRESETS.samsa }
    ]
  }
];

const cart = {};
let orderMode = 'На вынос';
let isManualScroll = false;
let searchQuery = '';

const categoriesBar = document.getElementById('categories-bar');
const menuList = document.getElementById('menu-list');
const searchInput = document.getElementById('dish-search');
const cartBar = document.getElementById('cart-bar');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const cartModal = document.getElementById('cart-modal');
const cartItemsBox = document.getElementById('cart-items-box');
const modalTotalEl = document.getElementById('modal-total');

const deliveryBox = document.getElementById('delivery-box');
const deliveryAddressInput = document.getElementById('delivery-address');
const deliveryErrorEl = document.getElementById('delivery-error');
const deliveryNoticeEl = document.getElementById('delivery-notice');

const lightbox = document.getElementById('photo-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');

function getDishById(id) {
  for (const sec of MENU_SECTIONS) {
    const found = sec.items.find((d) => d.id === id);
    if (found) return found;
  }
  return null;
}

function setActiveCategoryButton(categoryId) {
  const pills = document.querySelectorAll('.cat-btn');
  pills.forEach((btn) => {
    const isMatch = btn.dataset.catId === categoryId;
    btn.classList.toggle('active', isMatch);
    if (isMatch) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  });
}

function syncDeliveryUI() {
  const isDelivery = orderMode === 'Доставка';
  deliveryBox.classList.toggle('hidden', !isDelivery);
  deliveryNoticeEl.classList.toggle('hidden', !isDelivery);
  if (!isDelivery) {
    deliveryErrorEl.classList.add('hidden');
  }
}

function openPhotoLightbox(dish, activeSrc) {
  lightboxImg.src = activeSrc;
  lightboxImg.alt = dish.name;
  lightboxTitle.textContent = `${dish.name} — ${dish.price} ${CURRENCY}`;
  lightboxDesc.textContent = dish.desc;
  lightbox.classList.remove('hidden');
}

function renderCatalog() {
  categoriesBar.innerHTML = '';
  menuList.innerHTML = '';

  const q = searchQuery.trim().toLowerCase();

  MENU_SECTIONS.forEach((sec, idx) => {
    const filteredItems = q
      ? sec.items.filter(
          (d) => d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)
        )
      : sec.items;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.catId = sec.id;
    btn.className = `cat-btn ${idx === 0 ? 'active' : ''}`;
    btn.textContent = sec.title;
    btn.addEventListener('click', () => {
      const target = document.getElementById(`sec-${sec.id}`);
      if (!target) return;
      isManualScroll = true;
      setActiveCategoryButton(sec.id);
      target.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        isManualScroll = false;
      }, 650);
    });
    categoriesBar.appendChild(btn);

    if (filteredItems.length === 0) return;

    const sectionEl = document.createElement('section');
    sectionEl.className = 'section-block';
    sectionEl.id = `sec-${sec.id}`;

    const headRow = document.createElement('div');
    headRow.className = 'section-header-row';
    headRow.innerHTML = `
      <h2 class="section-heading">${sec.title}</h2>
      <div class="section-line"></div>
    `;
    sectionEl.appendChild(headRow);

    const grid = document.createElement('div');
    grid.className = 'dishes-grid';

    filteredItems.forEach((dish) => {
      const card = document.createElement('article');
      card.className = 'dish-card';
      card.innerHTML = `
        <div class="dish-photo-wrap">
          <img class="dish-photo" src="${dish.img}" alt="${dish.name}" loading="lazy" />
          <div class="dish-photo-overlay"></div>
          ${dish.tag ? `<span class="dish-tag-badge">${dish.tag}</span>` : ''}
          <span class="zoom-hint">Фото</span>
        </div>
        <div class="dish-body">
          <h3 class="dish-name">${dish.name}</h3>
          <p class="dish-desc">${dish.desc}</p>
          <div class="dish-footer">
            <div class="dish-price-group">
              <span class="dish-price">${dish.price} ${CURRENCY}</span>
              ${dish.checkPrice ? '<span class="price-flag">уточнить цену</span>' : ''}
            </div>
            <div id="ctrl-${dish.id}"></div>
          </div>
        </div>
      `;

      const imgEl = card.querySelector('.dish-photo');
      imgEl.addEventListener('error', () => {
        if (imgEl.src !== dish.fallback) {
          imgEl.src = dish.fallback;
        }
      });

      card.querySelector('.dish-photo-wrap').addEventListener('click', () => {
        openPhotoLightbox(dish, imgEl.currentSrc || imgEl.src);
      });

      grid.appendChild(card);
    });

    sectionEl.appendChild(grid);
    menuList.appendChild(sectionEl);
  });

  refreshAllSteppers();
}

function refreshDishStepper(dishId) {
  const slot = document.getElementById(`ctrl-${dishId}`);
  if (!slot) return;
  const qty = cart[dishId] || 0;

  if (qty === 0) {
    slot.innerHTML = `<button type="button" class="add-dish-btn">+ В заказ</button>`;
    slot.querySelector('.add-dish-btn').addEventListener('click', () => changeDishQty(dishId, 1));
  } else {
    slot.innerHTML = `
      <div class="stepper">
        <button type="button" class="step-btn dec">−</button>
        <span class="step-num">${qty}</span>
        <button type="button" class="step-btn inc">+</button>
      </div>
    `;
    slot.querySelector('.dec').addEventListener('click', () => changeDishQty(dishId, -1));
    slot.querySelector('.inc').addEventListener('click', () => changeDishQty(dishId, 1));
  }
}

function refreshAllSteppers() {
  MENU_SECTIONS.forEach((sec) => sec.items.forEach((d) => refreshDishStepper(d.id)));
  refreshCartBar();
}

function changeDishQty(dishId, delta) {
  const next = (cart[dishId] || 0) + delta;
  if (next <= 0) {
    delete cart[dishId];
  } else {
    cart[dishId] = next;
  }
  refreshDishStepper(dishId);
  refreshCartBar();
  if (!cartModal.classList.contains('hidden')) {
    renderCartModal();
  }
}

function calcCart() {
  let count = 0;
  let total = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const dish = getDishById(id);
    if (dish) {
      count += qty;
      total += dish.price * qty;
    }
  }
  return { count, total };
}

function refreshCartBar() {
  const { count, total } = calcCart();
  if (count === 0) {
    cartBar.classList.add('hidden');
  } else {
    cartBar.classList.remove('hidden');
    cartCountEl.textContent = count;
    cartTotalEl.textContent = `${total} ${CURRENCY}`;
  }
}

function renderCartModal() {
  const { count, total } = calcCart();
  if (count === 0) {
    cartModal.classList.add('hidden');
    return;
  }

  cartItemsBox.innerHTML = '';
  for (const [id, qty] of Object.entries(cart)) {
    const dish = getDishById(id);
    if (!dish) continue;
    const row = document.createElement('div');
    row.className = 'cart-item-row';
    row.innerHTML = `
      <div>
        <div class="dish-name">${dish.name}</div>
        <div class="dish-desc">${dish.price} ${CURRENCY} × ${qty} = <strong>${dish.price * qty} ${CURRENCY}</strong></div>
      </div>
      <div class="stepper">
        <button type="button" class="step-btn dec">−</button>
        <span class="step-num">${qty}</span>
        <button type="button" class="step-btn inc">+</button>
      </div>
    `;
    row.querySelector('.dec').addEventListener('click', () => changeDishQty(id, -1));
    row.querySelector('.inc').addEventListener('click', () => changeDishQty(id, 1));
    cartItemsBox.appendChild(row);
  }

  modalTotalEl.textContent = `${total} ${CURRENCY}`;
  syncDeliveryUI();
}

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    orderMode = btn.dataset.mode;
    syncDeliveryUI();
  });
});

deliveryAddressInput.addEventListener('input', () => {
  if (deliveryAddressInput.value.trim()) {
    deliveryErrorEl.classList.add('hidden');
  }
});

document.getElementById('open-cart-btn').addEventListener('click', () => {
  renderCartModal();
  cartModal.classList.remove('hidden');
});

document.getElementById('close-cart-btn').addEventListener('click', () => {
  cartModal.classList.add('hidden');
});

cartModal.addEventListener('click', (e) => {
  if (e.target === cartModal) cartModal.classList.add('hidden');
});

document.getElementById('close-lightbox-btn').addEventListener('click', () => {
  lightbox.classList.add('hidden');
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.add('hidden');
});

document.getElementById('send-wa-btn').addEventListener('click', () => {
  const { count, total } = calcCart();
  if (count === 0) return;

  const address = deliveryAddressInput.value.trim();
  if (orderMode === 'Доставка' && !address) {
    deliveryErrorEl.classList.remove('hidden');
    deliveryAddressInput.focus();
    return;
  }

  const note = document.getElementById('order-note').value.trim();
  const lines = [
    'Здравствуйте! Заказ с сайта *RAHAT DAAMY*:',
    `Формат: *${orderMode}*`
  ];

  if (orderMode === 'Доставка') {
    lines.push(`Адрес доставки: *${address}*`);
  }

  lines.push('');

  let num = 1;
  for (const [id, qty] of Object.entries(cart)) {
    const dish = getDishById(id);
    if (dish) {
      lines.push(`${num}. ${dish.name} — ${qty} шт. (${dish.price * qty} ${CURRENCY})`);
      num++;
    }
  }

  lines.push('');
  lines.push(`*Итого за заказ: ${total} ${CURRENCY}*`);

  if (orderMode === 'Доставка') {
    lines.push('Примечание: заказ оформляем и передаём мы, оплату доставки клиент оплачивает самостоятельно (Яндекс / курьер).');
  }

  if (note) {
    lines.push(`Комментарий: ${note}`);
  }

  window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
});

window.addEventListener('scroll', () => {
  if (isManualScroll) return;
  const sections = document.querySelectorAll('.section-block');
  let activeId = MENU_SECTIONS[0]?.id || '';

  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 145) {
      activeId = sec.id.replace('sec-', '');
    }
  });

  if (activeId) {
    setActiveCategoryButton(activeId);
  }
}, { passive: true });

renderCatalog();