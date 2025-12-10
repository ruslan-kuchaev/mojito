const navLinks = [
 {
	id: "cocktails",
	title: "Коктейли",
 },
 {
	id: "about",
	title: "О нас",
 },
 {
	id: "art",
	title: "Искусство",
 },
 {
	id: "contact",
	title: "Контакты",
 },
];

const cocktailLists = [
 {
	name: "Chapel Hill Shiraz",
	country: "AU",
	detail: "Бутылка",
	price: "$10",
 },
 {
	name: "Caten Malbee",
	country: "AU",
	detail: "Бутылка",
	price: "$49",
 },
 {
	name: "Rhino Pale Ale",
	country: "CA",
	detail: "750 мл",
	price: "$20",
 },
 {
	name: "Irish Guinness",
	country: "IE",
	detail: "600 мл",
	price: "$29",
 },
];

const mockTailLists = [
 {
	name: "Tropical Bloom",
	country: "US",
	detail: "Бутылка",
	price: "$10",
 },
 {
	name: "Passionfruit Mint",
	country: "US",
	detail: "Бутылка",
	price: "$49",
 },
 {
	name: "Citrus Glow",
	country: "CA",
	detail: "750 мл",
	price: "$20",
 },
 {
	name: "Lavender Fizz",
	country: "IE",
	detail: "600 мл",
	price: "$29",
 },
];

const profileLists = [
 {
	imgPath: "/images/profile1.png",
 },
 {
	imgPath: "/images/profile2.png",
 },
 {
	imgPath: "/images/profile3.png",
 },
 {
	imgPath: "/images/profile4.png",
 },
];

const featureLists = [
 "Идеально сбалансированные смеси",
 "Украшено до совершенства",
 "Ледяной холод каждый раз",
 "Мастерски взболтанные и перемешанные",
];

const goodLists = [
 "Отборные ингредиенты",
 "Фирменные техники",
 "Барменское искусство в действии",
 "Свежеприготовленные ароматы",
];

const storeInfo = {
 heading: "Где нас найти",
 address: "456, Raq Blvd. #404, Los Angeles, CA 90210",
 contact: {
	phone: "(555) 987-6543",
	email: "hello@jsmcocktail.com",
 },
};

const openingHours = [
 { day: "Пн–Чт", time: "11:00 – 00:00" },
 { day: "Пт", time: "11:00 – 02:00" },
 { day: "Сб", time: "9:00 – 02:00" },
 { day: "Вс", time: "9:00 – 01:00" },
];

const socials = [
 {
	name: "Instagram",
	icon: "/images/insta.png",
	url: "#",
 },
 {
	name: "X (Twitter)",
	icon: "/images/x.png",
	url: "#",
 },
 {
	name: "Facebook",
	icon: "/images/fb.png",
	url: "#",
 },
];

const allCocktails = [
 {
	id: 1,
	name: "Классический Мохито",
	image: "/images/drink1.png",
	title: "Простые ингредиенты, смелый вкус",
	description:
	 "Приготовленный из текилы, сока лайма и апельсинового ликера, Маргарита легко готовится и полна характера. Добавьте соленый край для идеального напитка в летние вечера.",
 },
 {
	id: 2,
	name: "Малиновый Мохито",
	image: "/images/drink2.png",
	title: "Классика с изюминкой, которая никогда не подводит",
	description:
	 "Маргарита — это классика, которая сочетает терпкий лайм, мягкую текилу и нотку сладости. Взболтанная, замороженная или со льдом — она всегда свежая и освежающая.",
 },
 {
	id: 3,
	name: "Фиолетовый бриз",
	image: "/images/drink3.png",
	title: "Простые ингредиенты, смелый вкус",
	description:
	 "Приготовленный из текилы, сока лайма и апельсинового ликера, Маргарита легко готовится и полна характера. Добавьте соленый край для идеального напитка в летние вечера.",
 },
 {
	id: 4,
	name: "Кюрасао Мохито",
	image: "/images/drink4.png",
	title: "Создано с заботой, налито с любовью",
	description:
	 "Каждый коктейль готовится из свежих ингредиентов и с страстью к совершенству каждого налива, будь то празднование или просто отдых.",
 },
];

export {
 navLinks,
 cocktailLists,
 mockTailLists,
 profileLists,
 featureLists,
 goodLists,
 openingHours,
 storeInfo,
 socials,
 allCocktails,
};
