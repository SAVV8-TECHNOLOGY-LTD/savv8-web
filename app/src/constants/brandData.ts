import apple_logo from "@/assets/brandLogos/appleLogo.png";
import nike_Logo from "@/assets/brandLogos/nike_logo.png";
import temu_logo from "@/assets/brandLogos/temu_logo.png";
import lego_logo from "@/assets/brandLogos/lego_logo.png";
import tesco_logo from "@/assets/brandLogos/tesco_logo.png";
import boohooman_logo from "@/assets/brandLogos/boohooman_logo.png";
import zara_logo from "@/assets/brandLogos/zara_logo.png";
import fashionNova_logo from "@/assets/brandLogos/fashionNova_logo.png";
import booking_com_logo from "@/assets/brandLogos/booking.com_logo.png";
// CJ Partner brand logos
import landsEnd_logo from "@/assets/brandLogos/LandsEnd_logo.png";
import brandAlley_logo from "@/assets/brandLogos/BrandAlley_logos.png";
import reg123_logo from "@/assets/brandLogos/123_reg_logos.png";
import footshop_logo from "@/assets/brandLogos/footshop_logo.jpeg";
import lyleScott_logo from "@/assets/brandLogos/Lyle-&-Scott_logo.png";
import barcelo_logo from "@/assets/brandLogos/Barcelo-Hotel-Group_logo.png";

export interface Brand {
  id: string;
  name: string;
  logo: string;
  category: string;
  description: string;
  website: string;
  color?: string;
  isPartner?: boolean; // CJ/Awin partner brands
}

// CJ Partner Brands - These have actual offers in the app
export const cjPartnerBrands: Brand[] = [
  {
    id: "landsend",
    name: "Lands' End",
    logo: landsEnd_logo,
    category: "Fashion",
    description: "Classic American clothing and home goods",
    website: "https://landsend.co.uk",
    color: "#1B5E20",
    isPartner: true
  },
  {
    id: "brandalley",
    name: "BrandAlley",
    logo: brandAlley_logo,
    category: "Fashion",
    description: "Designer fashion outlet with up to 80% off",
    website: "https://brandalley.co.uk",
    color: "#E91E63",
    isPartner: true
  },
  {
    id: "123reg",
    name: "123 Reg",
    logo: reg123_logo,
    category: "Tech",
    description: "Domain registration and web hosting",
    website: "https://123-reg.co.uk",
    color: "#2196F3",
    isPartner: true
  },
  {
    id: "footshop",
    name: "Footshop",
    logo: footshop_logo,
    category: "Fashion",
    description: "Premium sneakers and streetwear",
    website: "https://footshop.co.uk",
    color: "#FF5722",
    isPartner: true
  },
  {
    id: "lyleandscott",
    name: "Lyle & Scott",
    logo: lyleScott_logo,
    category: "Fashion",
    description: "Heritage British menswear brand",
    website: "https://lyleandscott.com",
    color: "#1A237E",
    isPartner: true
  },
  {
    id: "barcelo",
    name: "Barceló Hotels",
    logo: barcelo_logo,
    category: "Travel",
    description: "Luxury hotels and resorts worldwide",
    website: "https://barcelo.com",
    color: "#00BCD4",
    isPartner: true
  },
];

// Featured brands for showcase
export const partnerBrands: Brand[] = [
  {
    id: "1",
    name: "Apple",
    logo: apple_logo,
    category: "Electronics",
    description: "Leading electronics retailer with exclusive student discounts",
    website: "https://apple.com"
  },
  {
    id: "2",
    name: "Nike",
    logo: nike_Logo,
    category: "Healthcare",
    description: "NHS worker benefits and wellness products",
    website: "https://nike.com"
  },
  {
    id: "3",
    name: "Temu",
    logo: temu_logo,
    category: "Education",
    description: "Educational resources and student lifestyle savings",
    website: "https://temu.com"
  },
  {
    id: "4",
    name: "Tesco",
    logo: tesco_logo,
    category: "Home & Living",
    description: "Home improvement and lifestyle products",
    website: "https://tesco.com"
  },
  {
    id: "5",
    name: "LEGO",
    logo: lego_logo,
    category: "E-commerce",
    description: "LEGO is a renowned Danish toy company known for its interlocking plastic bricks.",
    website: "https://lego.com"
  },
  {
    id: "6",
    name: "BoohoomaMAN",
    logo: boohooman_logo,
    category: "Books & Media",
    description: "Books, audiobooks, and educational content",
    website: "https://boohooman.com"
  },
  {
    id: "7",
    name: "ZARA",
    logo: zara_logo,
    category: "Fashion",
    description: "Zara is one of the biggest international fashion companies",
    website: "https://zara.com"
  },
  {
    id: "8",
    name: "Fashion Nova",
    logo: fashionNova_logo,
    category: "Fashion",
    description: "Fashion Nova is a trendy fashion brand known for its stylish clothing.",
    website: "https://fashionnova.com"
  },
  {
    id: "9",
    name: "Booking.com",
    logo: booking_com_logo,
    category: "Travel",
    description: "Travel and accommodation booking platform",
    website: "https://booking.com"
  },
  // Add CJ partners to main list
  ...cjPartnerBrands,
];

// All brands for carousel (combining both lists)
export const allBrandsForCarousel: Brand[] = [
  ...partnerBrands,
];

export const getBrandsByCategory = (category: string): Brand[] => {
  return partnerBrands.filter(brand => brand.category === category);
};

export const getBrandCategories = (): string[] => {
  return [...new Set(partnerBrands.map(brand => brand.category))];
};