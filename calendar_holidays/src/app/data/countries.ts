export interface Country {
  code: string;
  name: string;
  nameThai: string;
}

export const countries: Country[] = [
  { code: "TH", name: "Thailand", nameThai: "ประเทศไทย" },
  { code: "US", name: "United States", nameThai: "สหรัฐอเมริกา" },
  { code: "JP", name: "Japan", nameThai: "ญี่ปุ่น" },
  { code: "CN", name: "China", nameThai: "จีน" },
  { code: "KR", name: "South Korea", nameThai: "เกาหลีใต้" },
  { code: "SG", name: "Singapore", nameThai: "สิงคโปร์" },
  { code: "MY", name: "Malaysia", nameThai: "มาเลเซีย" },
  { code: "ID", name: "Indonesia", nameThai: "อินโดนีเซีย" },
  { code: "PH", name: "Philippines", nameThai: "ฟิลิปปินส์" },
  { code: "VN", name: "Vietnam", nameThai: "เวียดนาม" },
  { code: "GB", name: "United Kingdom", nameThai: "สหราชอาณาจักร" },
  { code: "DE", name: "Germany", nameThai: "เยอรมนี" },
  { code: "FR", name: "France", nameThai: "ฝรั่งเศส" },
  { code: "IT", name: "Italy", nameThai: "อิตาลี" },
  { code: "ES", name: "Spain", nameThai: "สเปน" },
  { code: "CA", name: "Canada", nameThai: "แคนาดา" },
  { code: "AU", name: "Australia", nameThai: "ออสเตรเลีย" },
  { code: "NZ", name: "New Zealand", nameThai: "นิวซีแลนด์" },
  { code: "IN", name: "India", nameThai: "อินเดีย" },
  { code: "BR", name: "Brazil", nameThai: "บราซิล" },
  { code: "MX", name: "Mexico", nameThai: "เม็กซิโก" },
  { code: "AR", name: "Argentina", nameThai: "อาร์เจนตินา" },
  { code: "CL", name: "Chile", nameThai: "ชิลี" },
  { code: "PE", name: "Peru", nameThai: "เปรู" },
  { code: "CO", name: "Colombia", nameThai: "โคลอมเบีย" },
  { code: "ZA", name: "South Africa", nameThai: "แอฟริกาใต้" },
  { code: "EG", name: "Egypt", nameThai: "อียิปต์" },
  { code: "NG", name: "Nigeria", nameThai: "ไนจีเรีย" },
  { code: "KE", name: "Kenya", nameThai: "เคนยา" },
  { code: "RU", name: "Russia", nameThai: "รัสเซีย" },
  { code: "TR", name: "Turkey", nameThai: "ตุรกี" },
  { code: "SA", name: "Saudi Arabia", nameThai: "ซาอุดีอาระเบีย" },
  { code: "AE", name: "United Arab Emirates", nameThai: "สหรัฐอาหรับเอมิเรตส์" },
  { code: "IL", name: "Israel", nameThai: "อิสราเอล" },
  { code: "IR", name: "Iran", nameThai: "อิหร่าน" },
  { code: "PK", name: "Pakistan", nameThai: "ปากีสถาน" },
  { code: "BD", name: "Bangladesh", nameThai: "บังกลาเทศ" },
  { code: "LK", name: "Sri Lanka", nameThai: "ศรีลังกา" },
  { code: "NP", name: "Nepal", nameThai: "เนปาล" },
  { code: "MM", name: "Myanmar", nameThai: "เมียนมาร์" },
  { code: "LA", name: "Laos", nameThai: "ลาว" },
  { code: "KH", name: "Cambodia", nameThai: "กัมพูชา" },
  { code: "BN", name: "Brunei", nameThai: "บรูไน" },
  { code: "TL", name: "Timor-Leste", nameThai: "ติมอร์-เลสเต" },
];

// ฟังก์ชันช่วยเหลือ
export const getCountryName = (code: string, language: string = "TH"): string => {
  const found = countries.find(c => c.code === code);
  return found ? (language === "TH" ? found.nameThai : found.name) : code;
};

export const searchCountries = (searchTerm: string): Country[] => {
  return countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.nameThai.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.code.toLowerCase().includes(searchTerm.toLowerCase())
  );
};
