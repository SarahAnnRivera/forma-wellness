export type Collection = 'MOVE' | 'RESTORE' | 'REFRESH'

export type Product = {
  id: string
  collection: Collection
  category: string
  name: string
  manufacturer: string
  price: string
  description: string
  images: string[]
  specifications: {
    label: string
    value: string
  }[]
  reviews: {
    rating: number | null
    count: number | null
    source: string
  }
  manufacturerUrl: string
  affiliateUrl?: string
  discountCode?: string
  discountLabel?: string
  affiliateProductUrl?: string
  featured?: boolean
}

const SALUS_AFFILIATE_URL =
  'https://www.salussaunas.com/discount/FORMA?utm_source=affiliate&utm_campaign=FORMA'

const SALUS_DISCOUNT_CODE = 'FORMA'

const SALUS_CDN =
  'https://cdn.shopify.com/s/files/1/0720/7695/1854/files/'

function salusImages(files: string[]): string[] {
  return files.map((file) => `${SALUS_CDN}${file}`)
}

export const products: Product[] = [

  // ==========================================
  // RESTORE — SALUS SAUNAS
  // ==========================================

  {
    id: 'salus-element',
    collection: 'RESTORE',
    category: 'INFRARED SAUNAS',
    name: 'Element',
    manufacturer: 'Salus Saunas',
    price: '$3,795',
    description:
      'A compact indoor sauna offering full-spectrum infrared heating. Designed for two people, the Element provides an understated introduction to private residential wellness without requiring a dedicated spa room.',
    images: salusImages([
      'SaunaImages-NEW_2_deebea74-9eb5-41cd-aa89-76c5ae43c4bd.png?v=1775842593',
      'element-full-spectrum-infrared-indoor-sauna-2-person-highlights-v2.png?v=1791471068',
      'SaunaImages-NEW_c47adac1-0e50-4500-9253-4feacce96978.png?v=1775842593',
      'Respite_eff8a748-6a76-4dc0-bf7e-72a341262d2a.png?v=1775842593',
      'Sauna_PNGs_1_61002575-6c99-4e13-a5d2-2dd9a1cbf2b9.png?v=1775842593',
      'Sauna_PNGs_4_864c974e-36e8-495f-9139-717e92e5098a.png?v=1775842593',
      '1_94f0dfac-bc99-44a9-95a0-9a7ff50d6a5d.webp?v=1775842593',
      '4_febfca42-2c03-467f-8835-12dff0de48d1.webp?v=1775842593',
      '8_2182e7b7-f6a2-487d-845f-c9020b652a4e.webp?v=1775842593',
      'Respite_1.png?v=1775842593',
      '5_5804bef6-86b8-435e-bc9d-4d64873d29a2.webp?v=1775842593',
      '7_7ebdafe3-4935-4f89-a5c3-c6000b520202.webp?v=1775842593',
      '6_d79755ea-033e-4e15-81cd-16810c4405f7.webp?v=1775842593',
      '12_4a47628d-d6f5-4628-b8f1-06d8906071cc.webp?v=1775842593',
      '11_34712b5f-3659-4e53-935b-6e4bd4d9c9fa.webp?v=1775842593',
      '10_075039e3-5c95-49bb-a7f3-2ddbd1a3b4d6.webp?v=1775842593',
      '9_e4a62b2a-154b-4f9b-a6b3-561ee5e6ee48.webp?v=1775842593',
      '13_5d08063c-15ad-43c2-a49a-add131f5d3b4.webp?v=1775842593',
    ]),
    specifications: [
      { label: 'Capacity', value: '2 persons' },
      { label: 'Heating Type', value: 'Full-spectrum infrared' },
      { label: 'Placement', value: 'Indoor' },
    ],
    reviews: {
      rating: null,
      count: null,
      source: '',
    },
    manufacturerUrl:
      'https://www.salussaunas.com/products/element-2-person-full-spectrum-infrared-sauna',
    affiliateUrl: SALUS_AFFILIATE_URL,
    discountCode: SALUS_DISCOUNT_CODE,
    discountLabel: 'Save $100 on qualifying purchases',
    featured: false,
  },

  {
    id: 'salus-ally',
    collection: 'RESTORE',
    category: 'TRADITIONAL SAUNAS',
    name: 'Ally',
    manufacturer: 'Salus Saunas',
    price: '$6,395',
    description:
      'A traditional two-person indoor sauna suited to a dedicated home wellness space. The Ally brings the character of a conventional sauna into a compact residential setting.',
    images: salusImages([
      'SaunaImages-NEW_8.png?v=1774469857',
      'ally-traditional-indoor-sauna-2-person-highlights-v2.png?v=1791471579',
      '66_181df4d7-11ae-47ad-9a3a-b16f90cc36a8.png?v=1774469857',
      'SaunaImages-NEW_4_95b53702-f702-4c95-9f0b-6989d1c99616.png?v=1774469857',
      '67.png?v=1774469857',
      'Ally_Exterior_Front_View.png?v=1774469857',
      'Sauna_Transparent_PNGs_2.png?v=1774469857',
      'Sauna_Transparent_PNGs_1.png?v=1774469857',
      'Sauna_Transparent_PNGs_3.png?v=1774469857',
      'Ally_5.webp?v=1774469857',
      'Ally_6.jpg?v=1774469857',
      'Ally_11.webp?v=1774469857',
      'Ally_10.webp?v=1774469857',
      'Ally_7.webp?v=1774469857',
      'Ally_8.webp?v=1774469857',
      'Ally_9.webp?v=1774469857',
    ]),
    specifications: [
      { label: 'Capacity', value: '2 persons' },
      { label: 'Heating Type', value: 'Traditional' },
      { label: 'Placement', value: 'Indoor' },
      { label: 'Heater', value: '6 kW Harvia The Wall' },
      { label: 'Electrical', value: '220/240V hardwired, 30A' },
      { label: 'Exterior Dimensions', value: '60" W × 46" D × 83" H' },
      { label: 'Warranty', value: '7-year limited sauna warranty' },
    ],
    reviews: {
      rating: null,
      count: null,
      source: '',
    },
    manufacturerUrl:
      'https://www.salussaunas.com/products/ally-2-person-traditional-indoor-sauna',
    affiliateUrl: SALUS_AFFILIATE_URL,
    discountCode: SALUS_DISCOUNT_CODE,
    discountLabel: 'Save $100 on qualifying purchases',
    featured: false,
  },

  {
    id: 'salus-governor-king',
    collection: 'RESTORE',
    category: 'OUTDOOR SAUNAS',
    name: 'Governor King',
    manufacturer: 'Salus Saunas',
    price: '$9,345',
    description:
      'An architectural outdoor sauna accommodating four people. Thermally modified pine and alder seating create a refined natural finish, making the Governor King a distinctive addition to a residential garden or private outdoor spa.',
    images: salusImages([
      'SaunaImages-NEW_3_690194fc-a316-4a81-8af9-3869e4e30a18.png?v=1792712613',
      'governor-king-traditional-outdoor-sauna-4-person-highlights-v2.png?v=1791471752',
      '52_44e5a292-6a3c-4852-8630-6e381c166b2d.png?v=1775736081',
      '53.png?v=1792712614',
      '54.png?v=1775736081',
      '55.png?v=1775740481',
      '56.png?v=1792712613',
      'GovernorKingStandard_SAN08M008.png?v=1792090450',
      'SaunaImages-NEW_55fa1aee-2b56-4e44-8532-b7b0a3f9a6eb.png?v=1792708049',
      'SaunaImages-NEW_2_1b089ca6-1078-4b8f-8394-42ae1f621776.png?v=1775739964',
      'Back_View_1_f3218fda-82bd-490b-9fd1-087fd130fb1c.png?v=1775739964',
    ]),
    specifications: [
      { label: 'Capacity', value: '4 persons' },
      { label: 'Heating Type', value: 'Traditional' },
      { label: 'Placement', value: 'Outdoor' },
      { label: 'Exterior Dimensions', value: '81" W × 87" D × 83" H' },
      { label: 'Interior Dimensions', value: '78" W × 78" D × 77" H' },
      { label: 'Exterior Material', value: 'Thermally modified pine' },
      { label: 'Bench Material', value: 'Alder' },
      { label: 'Shipping Weight', value: '1,636 lbs' },
      { label: 'Warranty', value: '5-year limited sauna warranty' },
    ],
    reviews: {
      rating: null,
      count: null,
      source: '',
    },
    manufacturerUrl:
      'https://www.salussaunas.com/products/governor-king',
    affiliateUrl: SALUS_AFFILIATE_URL,
    discountCode: SALUS_DISCOUNT_CODE,
    discountLabel: 'Save $100 on qualifying purchases',
    featured: false,
  },

  {
    id: 'salus-renew-king',
    collection: 'RESTORE',
    category: 'HYBRID SAUNAS',
    name: 'Renew King',
    manufacturer: 'Salus Saunas',
    price: '$14,999',
    description:
      'A sophisticated outdoor hybrid sauna combining traditional electric heating with full-spectrum infrared technology. Designed for three people, the Renew King features a Canadian red cedar interior, integrated lighting and a choice of two separate heating experiences.',
    images: salusImages([
      '95.png?v=1774470474',
      'renew-king-hybrid-outdoor-sauna-3-person-highlights-v2.png?v=1791470836',
      '96.png?v=1774470474',
      'SaunaImages-NEW_9.png?v=1774472140',
      '98.png?v=1774470752',
      '91_43249e12-8288-42ed-ae4d-252d789c1653.png?v=1774472140',
      '92_9a7dbe3b-9977-471a-bfcc-0fdb5ce3b1b8.png?v=1774472140',
      'SaunaImages-NEW_9_f7ad33ce-38bc-4611-b1bf-1b2d5a33057a.png?v=1774472556',
      '90.png?v=1774472530',
      '91.png?v=1774472530',
      '92.png?v=1774472530',
      '546rt_6b44d77e-4259-4a38-bb1e-0b6412687ef0.webp?v=1774472556',
      '56te4dt_8d3388af-bba1-4715-bdc7-c3320843ca05.webp?v=1774472556',
      '4e4rt5_ccb76d67-cbd9-467e-be18-2a8045681be7.webp?v=1774472556',
      '5erdfrt_a8031a12-7dc4-4e15-9775-461b364df332.webp?v=1774472556',
      'ChromoTherapy_3x3_4b160a16-697a-4754-90d6-af96743dc8a5.jpg?v=1774472530',
    ]),
    specifications: [
      { label: 'Capacity', value: '3 persons' },
      { label: 'Heating Type', value: 'Traditional and full-spectrum infrared' },
      { label: 'Placement', value: 'Outdoor' },
      { label: 'Exterior Dimensions', value: '79.2" W × 70.5" D × 87.8" H' },
      { label: 'Interior Dimensions', value: '75" W × 53.4" D × 75" H' },
      { label: 'Assembled Weight', value: '955 lbs' },
      { label: 'Interior Material', value: 'Canadian red cedar' },
      { label: 'Traditional Heater', value: 'Harvia WALL 6 kW' },
      { label: 'Traditional Heater Electrical', value: '240V / 30A' },
      { label: 'Infrared Emitters', value: '9' },
      { label: 'Controls', value: 'Touchscreen' },
      { label: 'Audio', value: 'Integrated Bluetooth and speakers' },
      { label: 'Heating Operation', value: 'Traditional and infrared modes operate separately' },
    ],
    reviews: {
      rating: null,
      count: null,
      source: '',
    },
    manufacturerUrl:
      'https://www.salussaunas.com/products/renew-king',
    affiliateUrl: SALUS_AFFILIATE_URL,
    discountCode: SALUS_DISCOUNT_CODE,
    discountLabel: 'Save $100 on qualifying purchases',
    featured: false,
  },

  // ==========================================
  // REFRESH — SALUS COLD IMMERSION
  // Pending confirmation of affiliate eligibility
  // ==========================================

  {
    id: 'salus-glacier',
    collection: 'REFRESH',
    category: 'COLD IMMERSION',
    name: 'Glacier',
    manufacturer: 'Salus Saunas',
    price: '$7,490',
    description:
      'A compact residential cold immersion system featuring a Thermo-Pine exterior, contoured fiberglass interior and Wi-Fi controlled heating and cooling. Delivered fully assembled with matching wooden steps.',
    images: salusImages([
      '337.png?v=1790860587',
      '338.png?v=1790860587',
      'hf_20261001_180303_6ef34994-a05e-43e1-bad4-cf262c43e257.png?v=1790878367',
      '339.png?v=1790860587',
      '340.png?v=1790860589',
      'SaunaImages-NEW_32.png?v=1790861159',
      'SaunaImages-NEW_31.png?v=1790861202',
    ]),
    specifications: [
      { label: 'Capacity', value: '1 person' },
      { label: 'Water Capacity', value: '124 gallons' },
      { label: 'Exterior Dimensions', value: '40" diameter × 41.3" H' },
      { label: 'Interior Dimensions', value: '34.4" diameter × 36" H' },
      { label: 'Empty Weight', value: '124 lbs' },
      { label: 'Exterior', value: 'Thermo-Pine' },
      { label: 'Interior', value: 'Contoured fiberglass' },
      { label: 'Chiller', value: '1 HP Wi-Fi cold/heat system' },
      { label: 'Electrical', value: '120V / 15A dedicated circuit' },
      { label: 'Minimum Temperature', value: '37°F' },
      { label: 'Filtration', value: '20-micron filtration' },
      { label: 'Sanitation', value: 'Integrated ozone system' },
      { label: 'Installation', value: 'Fully assembled tub' },
      { label: 'Warranty', value: '1-year limited' },
    ],
    reviews: {
      rating: null,
      count: null,
      source: '',
    },
    manufacturerUrl:
      'https://www.salussaunas.com/products/glacier-cold-plunge-tub',
    featured: false,
  },

  {
    id: 'salus-snowpiercer',
    collection: 'REFRESH',
    category: 'COLD IMMERSION',
    name: 'Snowpiercer',
    manufacturer: 'Salus Saunas',
    price: '$6,495',
    description:
      'A barrel-style cold immersion system crafted from Pacific cedar with a stainless steel interior. Integrated seating, wooden entry steps and a Wi-Fi controlled chiller create a practical yet refined addition to a private residential spa.',
    images: salusImages([
      'SaunaPNGs_29.png?v=1736900217',
      'snowpiercer-cold-plunge-tub-pvc-highlights.png?v=1791466177',
      'SaunaPNGs_30.png?v=1736900217',
      'DCT-B-042-PLPC_5.webp?v=1754668281',
      'unnamed-1.jpg?v=1754668281',
      'rn-image_picker_lib_temp_1e2c09f9-27c1-41b1-8ef8-473b5e349e08.jpg?v=1754668281',
      'image-10.png?v=1754668281',
      'DCTCHiller_3.png?v=1754668281',
      'DCTCHiller_2_2.png?v=1754668281',
      'DCTCHiller_1.png?v=1754668281',
      'Chiller_1.webp?v=1754668281',
      'Chiller_4_1.webp?v=1754668281',
      'Chiller_2.webp?v=1754668281',
      'chiller.webp?v=1749747802',
    ]),
    specifications: [
      { label: 'Capacity', value: '1–2 persons' },
      { label: 'Dimensions', value: '42" W × 39.5" H' },
      { label: 'Weight', value: '220 lbs' },
      { label: 'Exterior Material', value: 'Pacific cedar' },
      { label: 'Interior Material', value: 'Stainless steel' },
      { label: 'Chiller', value: '1 HP Wi-Fi cold/heat system' },
      { label: 'Temperature Range', value: '37–85°F' },
      { label: 'Electrical', value: '120V / 15A dedicated circuit' },
      { label: 'Filtration', value: 'Two-stage, 20-micron filtration' },
      { label: 'Sanitation', value: 'Integrated ozone system' },
      { label: 'Accessories', value: 'Entry steps and locking cover' },
      { label: 'Warranty', value: '1-year limited' },
    ],
    reviews: {
      rating: null,
      count: null,
      source: '',
    },
    manufacturerUrl:
      'https://www.salussaunas.com/products/snowpiercer',
    featured: false,
  },

  {
    id: 'salus-vortex',
    collection: 'REFRESH',
    category: 'COLD IMMERSION',
    name: 'Vortex',
    manufacturer: 'Salus Saunas',
    price: '$8,670',
    description:
      'A spacious residential immersion system pairing stainless steel with a Canadian red cedar exterior. The Vortex offers both heated and chilled immersion, with commercial-grade temperature control, integrated lighting and app-based operation.',
    images: salusImages([
      '332.png?v=1790860351',
      '333.png?v=1790860351',
      '334.png?v=1790860351',
      '335.png?v=1790860351',
      '336.png?v=1790860351',
    ]),
    specifications: [
      { label: 'Capacity', value: '1 person' },
      { label: 'Water Capacity', value: '180 gallons' },
      { label: 'Dimensions', value: '79.8" W × 35" D × 30" H' },
      { label: 'Dry Weight', value: '460 lbs' },
      { label: 'Exterior Material', value: 'Canadian red cedar' },
      { label: 'Interior Material', value: '304 stainless steel' },
      { label: 'Temperature Range', value: '34–108°F' },
      { label: 'Cooling Capacity', value: '4.45 kW' },
      { label: 'Heating Capacity', value: '4.36 kW' },
      { label: 'Electrical', value: '110–120V / 60Hz' },
      { label: 'Controls', value: 'Touchscreen and Wi-Fi app' },
      { label: 'Filtration', value: '20-micron filtration' },
      { label: 'Sanitation', value: 'Integrated ozone system' },
      { label: 'Lighting', value: 'Integrated LED lighting' },
      { label: 'Warranty', value: '2-year limited residential warranty' },
    ],
    reviews: {
      rating: null,
      count: null,
      source: '',
    },
    manufacturerUrl:
      'https://www.salussaunas.com/products/vortex-cold-plunge-tub',
    featured: false,
  },
  // Paste these three objects inside the existing products array.
{
  "id": "altas-3136c",
  "collection": "MOVE",
  "category": "STRENGTH SYSTEMS",
  "name": "AL-3136C Flagship Strength System",
  "manufacturer": "Altas Strength",
  "price": "From $5,399",
  "description": "A limited-edition integrated strength system with height-adjustable swing arms and selectable cable ratios, designed for private gyms and professional training spaces. Available for preorder.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/01.jpg?v=1792699320",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/04_f07dd6a6-8da3-4aec-b925-254365998a26.jpg?v=1792702021",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/02.jpg?v=1792699320",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/06.jpg?v=1792699320",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/11_87e6bda8-e5c1-4e80-9e29-d85425f2158f.jpg?v=1792699320",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/04_7fc11f06-49ec-454a-82a5-18c8ceffba5d.jpg?v=1793991484",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/03_10d692a6-e9b3-4eb7-ad9a-078da99e949a.jpg?v=1793991485",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/02_2666db14-b5b1-4243-b8bc-c57721dc268b.jpg?v=1793991484",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/09_20d0d238-0cd3-41ed-89bb-1e082fe9fc03.jpg?v=1793991484",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/10_4b20a5c8-7300-4e04-8f13-02788c8c4da7.jpg?v=1793991484",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/08_656fba68-bb26-4f85-a181-f2894ff2c3a4.jpg?v=1793991484",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/06_3414fb78-9456-44ca-afb2-43138ba7d9d2.jpg?v=1793991484",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/07.jpg?v=1793991484",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/05_1697e008-2c4f-4b53-9a82-dda8e4e6cec6.jpg?v=1793991484",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/01_3083abc2-8e82-4300-8e28-09a09e0b91d0.jpg?v=1793991484",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3136.webp?v=1792699743",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/13_b9f890ef-b022-44ce-95c3-26302b4e61c0.jpg?v=1792700448",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/03_1b29a7db-339e-40b0-8c58-807b1e5dfc9f.jpg?v=1792699542",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/05_763d0d51-3143-40bc-a7de-00bb7eb26428.jpg?v=1792699542",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/04_5cb7e6ed-d1e4-4c39-9990-7b19454a4857.jpg?v=1792699542",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/08_9398eda3-785e-4319-8394-9a3ae4a1f47d.jpg?v=1792699541",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/09.jpg?v=1792699542",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/10_5375e2da-e8d4-4868-8051-0bab7ebf9e89.jpg?v=1792699541",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/12_b26b575b-0e9e-46b8-a113-b893b0d8df28.jpg?v=1792699542",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/11_993431ac-23d6-411d-966c-dd59a4b1472d.jpg?v=1792699542"
  ],
  "specifications": [
    {
      "label": "Availability",
      "value": "Preorder — anticipated shipping December 15, 2026"
    },
    {
      "label": "Cable ratio",
      "value": "Switchable 1:1 and 2:1"
    },
    {
      "label": "Swing arms",
      "value": "Height adjustable"
    },
    {
      "label": "Production",
      "value": "Limited to 100 units worldwide"
    },
    {
      "label": "Warranty",
      "value": "Advertised VIP lifetime warranty; terms apply"
    }
  ],
  "reviews": {
    "rating": null,
    "count": null,
    "source": "Not verified"
  },
  "manufacturerUrl": "https://altasstrength.com/products/altas-strength-light-commercial-smith-machine-al-3136c",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=130493&awinaffid=3167888&ued=https%3A%2F%2Faltasstrength.com%2Fproducts%2Faltas-strength-light-commercial-smith-machine-al-3136c&platform=pl",
  "featured": false
},
{
  "id": "altas-3136",
  "collection": "MOVE",
  "category": "STRENGTH SYSTEMS",
  "name": "AL-3136 All-in-One Strength System",
  "manufacturer": "Altas Strength",
  "price": "$4,499",
  "description": "An integrated strength system combining eight training stations with selectable cable ratios for versatile full-body training.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/AL3136_Tr_02.png?v=1781291878",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3136.png?v=1772575724",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3136_9.jpg?v=1772575724",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/AL3136_Tr_01.png?v=1781291878",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/AL3136_Tr_06.png?v=1781291879",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/AL3136_Tr_04.png?v=1781291878",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/AL3136_Tr_03.png?v=1781291878",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/AL3136_Tr_07.png?v=1781291878",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3136_4_fe7943c0-2fc1-492c-aa79-e4a36eaadd34.jpg?v=1772575724",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3136_11.jpg?v=1772575724",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3136_10_4e33b13d-721a-46c1-b9d4-7bcff137b044.jpg?v=1772575724",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3136_4.jpg?v=1772575724",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3136_1.jpg?v=1754081937",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3136_12_706235f0-0120-4b63-9d4f-108175ade8ab.jpg?v=1772575724",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/AL3136_Tr_05.png?v=1781291878"
  ],
  "specifications": [
    {
      "label": "Cable ratio",
      "value": "Switchable 1:1 and 2:1"
    },
    {
      "label": "Training stations",
      "value": "Squat rack, Smith machine, cable trainer, chin-up, suspension, core, lat pulldown and low row"
    }
  ],
  "reviews": {
    "rating": null,
    "count": null,
    "source": "Not verified"
  },
  "manufacturerUrl": "https://altasstrength.com/products/altas-strength-light-commercial-smith-machine-al-3136",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=130493&awinaffid=3167888&ued=https%3A%2F%2Faltasstrength.com%2Fproducts%2Faltas-strength-light-commercial-smith-machine-al-3136&platform=pl",
  "featured": false
},
{
  "id": "altas-3107",
  "collection": "MOVE",
  "category": "STRENGTH SYSTEMS",
  "name": "AL-3107 Folding Strength System",
  "manufacturer": "Altas Strength",
  "price": "$3,419",
  "description": "A folding nine-in-one strength system designed for space-conscious home gyms, with integrated cable resistance and a counterbalanced Smith machine.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/4_01c8493d-b8c1-4959-a0b3-d6c9f280f122.jpg?v=1770411771",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/7_277b0d6e-c967-4885-9fbb-5238e323828d.jpg?v=1770411771",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/5_8eea40e2-0753-4901-952e-d304f4dbd7bc.jpg?v=1770411771",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3107_open_3154a313-f4d6-461e-8faf-fed56a593eea.jpg?v=1770411771",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3107_close_738ced59-d8d6-49b9-8941-830e99f235cc.jpg?v=1764902831",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/6_3287100f-e7a7-4d36-a55f-c0a42bff5d21.jpg?v=1770411771",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3_65f0ad61-df20-4ece-9fc2-a2d6c0662b0f.jpg?v=1764902834",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/1_9dc5cd3f-e11e-41f6-aabc-a4e350f9e191.jpg?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/2_fd622e1a-8fde-4fac-a348-abee45c14d8b.jpg?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/1_0286d08e-ad92-4a7c-a154-648258715529.jpg?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3107_09.png?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3107_10.png?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3107_11.png?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3107_12.png?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3107_14.png?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3107_15.png?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/3107_16.png?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/8_0fb59ac1-4ef0-4e16-b985-a249ab6fdd8e.jpg?v=1764100256",
    "https://cdn.shopify.com/s/files/1/0833/1594/9872/files/rn-image_picker_lib_temp_78c5b3aa-1e47-4ea0-b725-cfd718d72645.jpg?v=1767971856"
  ],
  "specifications": [
    {
      "label": "Design",
      "value": "Folding"
    },
    {
      "label": "Weight stacks",
      "value": "180 kg total, as described by manufacturer"
    },
    {
      "label": "Training stations",
      "value": "Nine integrated stations"
    },
    {
      "label": "Weight plates",
      "value": "Not included"
    }
  ],
  "reviews": {
    "rating": null,
    "count": null,
    "source": "Not verified"
  },
  "manufacturerUrl": "https://altasstrength.com/products/3107",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=130493&awinaffid=3167888&ued=https%3A%2F%2Faltasstrength.com%2Fproducts%2F3107&platform=pl",
  "featured": false
},

// REFRESH — PLUNGE CHILL
// Draft: verify image permissions, prices and affiliate links before publishing.
{
  "id": "plunge-chill-1hp",
  "collection": "REFRESH",
  "category": "CHILLERS",
  "name": "1 HP Cold Plunge Chiller",
  "manufacturer": "Plunge Chill",
  "price": "$999",
  "description": "A standalone cooling system designed for consistent, ice-free cold immersion in residential wellness spaces.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/01-1hp-cold-plunge-chiller.webp?v=1794467499",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/02-1hp-cold-plunge-chiller.webp?v=1794467498",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/06-1hp-cold-plunge-chiller.webp?v=1794467498",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/03-1hp-cold-plunge-chiller.webp?v=1794468905",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/09-1hp-cold-plunge-chiller.webp?v=1794467499",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/04-1hp-cold-plunge-chiller.webp?v=1794467500",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/08-1hp-cold-plunge-chiller.webp?v=1794467499",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/PC_Product_Page_1HP_Cold_Plunge_Chiller_Hero_1_66acf4d5-ebba-42e6-8a2a-c3e9c55c6e94.jpg?v=1794469081"
  ],
  "specifications": [
    {
      "label": "Chiller",
      "value": "1 HP"
    },
    {
      "label": "Minimum Temperature",
      "value": "36°F"
    },
    {
      "label": "Placement",
      "value": "Indoor or outdoor"
    }
  ],
  "reviews": {
    "rating": null,
    "count": null,
    "source": "Not verified"
  },
  "manufacturerUrl": "https://plungechill.com/products/1hp-cold-plunge-chiller",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=122418&awinaffid=3167888&ued=https%3A%2F%2Fplungechill.com%2Fproducts%2F1hp-cold-plunge-chiller&platform=pl",
  "featured": false
},
{
  "id": "plunge-chill-classic",
  "collection": "REFRESH",
  "category": "CHILLERS",
  "name": "Classic Chiller",
  "manufacturer": "Plunge Chill",
  "price": "$459",
  "description": "A standalone water cooling system designed to pair with compatible cold immersion tubs, offering ice-free temperature control.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/01-cold-plunge-chiller.webp?v=1794463036",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/03-cold-plunge-chiller.webp?v=1794463036",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/08-cold-plunge-chiller-tub-xxl.webp?v=1794463863",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/PC-Product_13hp_cold_plunge_chiller_hero_Image4_3.webp?v=1796022027",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/04-cold-plunge-chiller-tub-max.webp?v=1794463438",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/06-cold-plunge-chiller.webp?v=1794463036",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/07-cold-plunge-chiller-tub-max.webp?v=1794463438",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/08-cold-plunge-chiller.webp?v=1794463036"
  ],
  "specifications": [
    {
      "label": "System Type",
      "value": "Standalone water chiller"
    },
    {
      "label": "Compatibility",
      "value": "Compatible cold plunge tubs"
    }
  ],
  "reviews": {
    "rating": null,
    "count": null,
    "source": "Not verified"
  },
  "manufacturerUrl": "https://plungechill.com/products/cold-plunge-chiller",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=122418&awinaffid=3167888&ued=https%3A%2F%2Fplungechill.com%2Fproducts%2Fcold-plunge-chiller&platform=pl",
  "featured": false
},
{
  "id": "plunge-chill-pro-1hp",
  "collection": "REFRESH",
  "category": "COLD IMMERSION",
  "name": "Pro + 1 HP Chiller",
  "manufacturer": "Plunge Chill",
  "price": "$1,399",
  "description": "A complete cold immersion system pairing a portable Pro tub with a powerful standalone chiller for indoor or outdoor wellness spaces.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/01-1hp-cold-plunge-chiller-tub-pro.webp?v=1794467499",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/08-1hp-cold-plunge-chiller-tub-pro.webp?v=1794467499",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/02-1hp-cold-plunge-chiller-tub-pro.webp?v=1794467499",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/03-1hp-cold-plunge-chiller-tub-pro.webp?v=1794472895",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/07-1hp-cold-plunge-chiller-tub-pro.webp?v=1794467499",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/03-plunge-chill-pro.webp?v=1794467498",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/02-plunge-chill-pro.webp?v=1794467498",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/PVC_Tub_Add4.jpg?v=1794472835",
    "https://cdn.shopify.com/s/files/1/0669/5380/5877/files/PVC_Tub_Add1.jpg?v=1794472959"
  ],
  "specifications": [
    {
      "label": "System Type",
      "value": "Tub and chiller bundle"
    },
    {
      "label": "Chiller",
      "value": "1 HP"
    },
    {
      "label": "Minimum Temperature",
      "value": "36°F"
    },
    {
      "label": "Placement",
      "value": "Indoor or outdoor"
    }
  ],
  "reviews": {
    "rating": null,
    "count": null,
    "source": "Not verified"
  },
  "manufacturerUrl": "https://plungechill.com/products/1hp-cold-plunge-chiller-tub-pro",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=122418&awinaffid=3167888&ued=https%3A%2F%2Fplungechill.com%2Fproducts%2F1hp-cold-plunge-chiller-tub-pro&platform=pl",
  "featured": false
},

// SWEAT KINGDOM — RESTORE
{
  "id": "sweat-kingdom-ridge",
  "collection": "RESTORE",
  "category": "SAUNAS",
  "name": "The Ridge (2-Person)",
  "manufacturer": "Sweat Kingdom",
  "price": "From $8,095",
  "description": "A compact outdoor traditional sauna crafted from red cedar, with a full-length window and pitched steel roof. Designed for two people and year-round outdoor use.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/Modern_Black_Cedar_Outdoor_Sauna_Cabin.png?v=1792620682",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Jul_28_2026_at_12_57_41_PM.png?v=1785265091",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Jul_28_2026_at_12_50_59_PM.png?v=1785264700",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Jul_28_2026_at_12_50_07_PM.png?v=1785264699",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Jul_28_2026_at_01_00_52_PM.png?v=1785265278",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Jul_28_2026_at_01_02_15_PM.png?v=1785265354",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Jul_27_2026_at_04_08_58_PM.png?v=1785190182",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Jul_27_2026_at_04_55_35_PM.png?v=1785192967"
  ],
  "specifications": [
    {
      "label": "Capacity",
      "value": "2 people"
    },
    {
      "label": "Construction",
      "value": "Natural red cedar"
    },
    {
      "label": "Roof",
      "value": "Pitched steel"
    },
    {
      "label": "Heater options",
      "value": "Harvia KIP 6 kW or Homecraft Revive Slim 6 kW WiFi"
    },
    {
      "label": "Maximum temperature",
      "value": "200°F"
    },
    {
      "label": "Exterior",
      "value": "Natural red cedar or black stain applied on site"
    },
    {
      "label": "Estimated lead time",
      "value": "6 weeks; seasonal delays possible"
    }
  ],
  "reviews": {
    "rating": null,
    "count": null,
    "source": "Not verified"
  },
  "manufacturerUrl": "https://sweatkingdom.com/products/the-ridge",
  "affiliateUrl": "https://www.awin1.com/cread.php?awinmid=125462&awinaffid=3167888&ued=https%3A%2F%2Fsweatkingdom.com%2Fproducts%2Fthe-ridge&platform=pl",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=125462&awinaffid=3167888&ued=https%3A%2F%2Fsweatkingdom.com%2Fproducts%2Fthe-ridge&platform=pl"
},
{
  "id": "sweat-kingdom-outpost",
  "collection": "RESTORE",
  "category": "SAUNAS",
  "name": "The Outpost (4–6 Person)",
  "manufacturer": "Sweat Kingdom",
  "price": "$25,695",
  "description": "A fully assembled outdoor sauna with insulated construction, customizable interior wood and window placement, and a WiFi-controlled traditional heater.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Aug_3_2026_at_04_35_54_PM.png?v=1785796579",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPTImageAug3_2026at04_08_46PM.png?v=1785796332",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPTImageAug3_2026at04_23_44PM.png?v=1785796331",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPTImageAug3_2026at04_08_53PM.png?v=1785796331",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPTImageAug3_2026at04_23_51PM.png?v=1785796331",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Aug_3_2026_at_04_46_38_PM.png?v=1785797272",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Aug_3_2026_at_04_51_59_PM.png?v=1785797560",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/ChatGPT_Image_Aug_3_2026_at_04_55_31_PM.png?v=1785797790"
  ],
  "specifications": [
    {
      "label": "Capacity",
      "value": "4–6 people"
    },
    {
      "label": "Interior",
      "value": "Western red cedar or thermo spruce"
    },
    {
      "label": "Roof",
      "value": "28-gauge steel"
    },
    {
      "label": "Heater",
      "value": "Homecraft Revive 9 WiFi-controlled"
    },
    {
      "label": "Maximum temperature",
      "value": "200°F"
    },
    {
      "label": "Exterior finishes",
      "value": "Tricorn Black, Iron Ore or Pearly White"
    },
    {
      "label": "Delivery",
      "value": "Fully assembled; shipping and placement quoted separately"
    },
    {
      "label": "Estimated lead time",
      "value": "8 weeks; seasonal delays possible"
    }
  ],
  "reviews": {
    "rating": null,
    "count": null,
    "source": "Not verified"
  },
  "manufacturerUrl": "https://sweatkingdom.com/products/the-outpost",
  "affiliateUrl": "https://www.awin1.com/cread.php?awinmid=125462&awinaffid=3167888&ued=https%3A%2F%2Fsweatkingdom.com%2Fproducts%2Fthe-outpost&platform=pl",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=125462&awinaffid=3167888&ued=https%3A%2F%2Fsweatkingdom.com%2Fproducts%2Fthe-outpost&platform=pl"
},
{
  "id": "sweat-kingdom-contrast",
  "collection": "RESTORE",
  "category": "SAUNAS",
  "name": "SK Contrast Custom Sauna & Cold Plunge Combo",
  "manufacturer": "Sweat Kingdom",
  "price": "From $35,995",
  "description": "A bespoke outdoor wellness installation combining a traditional sauna and cold plunge in one fully assembled structure. Customizable layouts, interior woods and heater options allow for a tailored private retreat.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/1_ffee02e4-6e4c-482a-a3d7-560549668367.png?v=1779303907",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/2_8954427a-a828-44e5-b8cd-c157bf420f18.png?v=1779303908",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/3_815a1dea-a287-4832-98d3-9a33721761f5.png?v=1779303908",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/4_c8a34991-526a-42c4-8649-1480dd924e8b.png?v=1779303907",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/5_4b46f3de-1ae5-43cf-842a-d6595264b117.png?v=1779303908",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/6_28941287-2eda-493b-a2ad-34332a848a09.png?v=1779303907",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/12_e3f49521-ca1f-4c1f-b579-73af4b29de6e.png?v=1779305312",
    "https://cdn.shopify.com/s/files/1/0639/1614/6852/files/11_40218d32-aa6e-409f-94e4-ced92d33a377.png?v=1779305312"
  ],
  "specifications": [
    {
      "label": "Sizes",
      "value": "8 × 10 ft, 8 × 12 ft, 8 × 16 ft"
    },
    {
      "label": "Interior options",
      "value": "Red cedar or thermo spruce; thermo aspen described as an additional option"
    },
    {
      "label": "Heater options",
      "value": "Harvia, HUUM, Homecraft or IKI"
    },
    {
      "label": "Configuration",
      "value": "Integrated sauna and cold plunge"
    },
    {
      "label": "Optional feature",
      "value": "Indoor or outdoor shower"
    },
    {
      "label": "Delivery",
      "value": "Fully assembled; placement equipment required"
    },
    {
      "label": "Lead time",
      "value": "Built to order; contact manufacturer for estimate"
    }
  ],
  "reviews": {
    "rating": null,
    "count": null,
    "source": "Not verified"
  },
  "manufacturerUrl": "https://sweatkingdom.com/products/sk-contrast",
  "affiliateUrl": "https://www.awin1.com/cread.php?awinmid=125462&awinaffid=3167888&ued=https%3A%2F%2Fsweatkingdom.com%2Fproducts%2Fsk-contrast&platform=pl",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=125462&awinaffid=3167888&ued=https%3A%2F%2Fsweatkingdom.com%2Fproducts%2Fsk-contrast&platform=pl"
},
// SWEATY YETI — draft; verify image rights before publishing.
// Affiliate homepage link supplied in approval; product deep links unverified.
{
  "id": "sweaty-yeti-sauna",
  "collection": "RESTORE",
  "category": "SAUNAS",
  "name": "Sauna",
  "manufacturer": "Sweaty Yeti Sauna",
  "price": "From $29,700",
  "description": "A compact sauna and cold plunge combination listed for four to six people.",
  "images": [
    "https://sweatyyetisauna.com/wp-content/uploads/2025/06/540-sauna.jpg"
  ],
  "specifications": [
    {
      "label": "Sauna capacity",
      "value": "4–6 people"
    },
    {
      "label": "Listed dimensions (L × W × H)",
      "value": "108 × 96 × 144 in"
    },
    {
      "label": "Electrical connection",
      "value": "60 amp"
    }
  ],
  "reviews": {
    "rating": null,
    "count": 0,
    "source": "Manufacturer product catalog"
  },
  "manufacturerUrl": "https://sweatyyetisauna.com/product/sauna/",
  "affiliateUrl": "https://sweatyyetisauna.com/?sld=225",
  "discountCode": "formaprivatewellness5"
},
{
  "id": "sweaty-yeti-sauna-plus",
  "collection": "RESTORE",
  "category": "SAUNAS",
  "name": "Sauna Plus",
  "manufacturer": "Sweaty Yeti Sauna",
  "price": "From $46,400",
  "description": "A four- to six-person sauna with a dedicated changing room.",
  "images": [
    "https://sweatyyetisauna.com/wp-content/uploads/2026/09/Untitled-design-26.png"
  ],
  "specifications": [
    {
      "label": "Sauna capacity",
      "value": "4–6 people"
    },
    {
      "label": "Listed dimensions (L × W × H)",
      "value": "204 × 96 × 144 in"
    },
    {
      "label": "Electrical connection",
      "value": "60 amp"
    }
  ],
  "reviews": {
    "rating": null,
    "count": 0,
    "source": "Manufacturer product catalog"
  },
  "manufacturerUrl": "https://sweatyyetisauna.com/product/sauna-plus/",
  "affiliateUrl": "https://sweatyyetisauna.com/?sld=225",
  "discountCode": "formaprivatewellness5"
},
{
  "id": "sweaty-yeti-sauna-max",
  "collection": "RESTORE",
  "category": "SAUNAS",
  "name": "Sauna Max",
  "manufacturer": "Sweaty Yeti Sauna",
  "price": "From $46,900",
  "description": "A larger sauna designed to accommodate eight to twelve people.",
  "images": [
    "https://sweatyyetisauna.com/wp-content/uploads/2025/06/540-sauna-plus.jpg"
  ],
  "specifications": [
    {
      "label": "Sauna capacity",
      "value": "8–12 people"
    },
    {
      "label": "Listed dimensions (L × W × H)",
      "value": "204 × 96 × 132 in"
    },
    {
      "label": "Electrical connection",
      "value": "75 amp"
    }
  ],
  "reviews": {
    "rating": null,
    "count": 0,
    "source": "Manufacturer product catalog"
  },
  "manufacturerUrl": "https://sweatyyetisauna.com/product/sauna-max/",
  "affiliateUrl": "https://sweatyyetisauna.com/?sld=225",
  "discountCode": "formaprivatewellness5"
},
{
  "id": "sweaty-yeti-sauna-fit",
  "collection": "RESTORE",
  "category": "SAUNAS",
  "name": "Sauna Fit",
  "manufacturer": "Sweaty Yeti Sauna",
  "price": "From $47,200",
  "description": "A four- to six-person sauna paired with a workout room.",
  "images": [
    "https://sweatyyetisauna.com/wp-content/uploads/2025/06/540-sauna-fit.jpg"
  ],
  "specifications": [
    {
      "label": "Sauna capacity",
      "value": "4–6 people"
    },
    {
      "label": "Listed dimensions (L × W × H)",
      "value": "204 × 96 × 144 in"
    },
    {
      "label": "Electrical connection",
      "value": "50 amp"
    }
  ],
  "reviews": {
    "rating": null,
    "count": 0,
    "source": "Manufacturer product catalog"
  },
  "manufacturerUrl": "https://sweatyyetisauna.com/product/sauna-fit/",
  "affiliateUrl": "https://sweatyyetisauna.com/?sld=225",
  "discountCode": "formaprivatewellness5"
},
{
  "id": "sweaty-yeti-sauna-plunge",
  "collection": "RESTORE",
  "category": "SAUNAS",
  "name": "Sauna Plunge",
  "manufacturer": "Sweaty Yeti Sauna",
  "price": "From $51,700",
  "description": "A four- to six-person sauna paired with a cold plunge.",
  "images": [
    "https://sweatyyetisauna.com/wp-content/uploads/2025/06/540-sauna-plunge.jpg"
  ],
  "specifications": [
    {
      "label": "Sauna capacity",
      "value": "4–6 people"
    },
    {
      "label": "Listed dimensions (L × W × H)",
      "value": "204 × 96 × 144 in"
    },
    {
      "label": "Electrical connection",
      "value": "60 amp"
    }
  ],
  "reviews": {
    "rating": null,
    "count": 0,
    "source": "Manufacturer product catalog"
  },
  "manufacturerUrl": "https://sweatyyetisauna.com/product/sauna-plunge/",
  "affiliateUrl": "https://sweatyyetisauna.com/?sld=225",
  "discountCode": "formaprivatewellness5"
},
{
  "id": "sweaty-yeti-sauna-plus-barrel",
  "collection": "RESTORE",
  "category": "SAUNAS",
  "name": "Sauna Plus Barrel Plunge",
  "manufacturer": "Sweaty Yeti Sauna",
  "price": "From $55,200",
  "description": "A four- to six-person sauna paired with a barrel plunge.",
  "images": [
    "https://sweatyyetisauna.com/wp-content/uploads/2026/04/Sauna-Plus-Barrel.png"
  ],
  "specifications": [
    {
      "label": "Sauna capacity",
      "value": "4–6 people"
    },
    {
      "label": "Listed dimensions (L × W × H)",
      "value": "204 × 96 × 144 in"
    },
    {
      "label": "Electrical connection",
      "value": "60 amp"
    }
  ],
  "reviews": {
    "rating": null,
    "count": 0,
    "source": "Manufacturer product catalog"
  },
  "manufacturerUrl": "https://sweatyyetisauna.com/product/sauna-plus-barrel/",
  "affiliateUrl": "https://sweatyyetisauna.com/?sld=225",
  "discountCode": "formaprivatewellness5"
},
{
  "id": "sweaty-yeti-fit-studio",
  "collection": "MOVE",
  "category": "WELLNESS STUDIOS",
  "name": "Fit Studio",
  "manufacturer": "Sweaty Yeti Sauna",
  "price": "From $32,300",
  "description": "A dedicated larger workout room for a private movement space.",
  "images": [
    "https://sweatyyetisauna.com/wp-content/uploads/2025/06/540-fit-plus.jpg"
  ],
  "specifications": [
    {
      "label": "Listed dimensions (L × W × H)",
      "value": "204 × 96 × 144 in"
    },
    {
      "label": "Electrical connection",
      "value": "20 amp"
    }
  ],
  "reviews": {
    "rating": null,
    "count": 0,
    "source": "Manufacturer product catalog"
  },
  "manufacturerUrl": "https://sweatyyetisauna.com/product/fit-studio/",
  "affiliateUrl": "https://sweatyyetisauna.com/?sld=225",
  "discountCode": "formaprivatewellness5"
},
{
  "id": "sweaty-yeti-plunge-max",
  "collection": "REFRESH",
  "category": "COLD PLUNGES",
  "name": "Plunge Max",
  "manufacturer": "Sweaty Yeti Sauna",
  "price": "From $44,400",
  "description": "An open cold plunge room designed as a dedicated immersion space.",
  "images": [
    "https://sweatyyetisauna.com/wp-content/uploads/2025/06/540-plunge-plus.jpg"
  ],
  "specifications": [
    {
      "label": "Listed dimensions (L × W × H)",
      "value": "204 × 96 × 144 in"
    },
    {
      "label": "Electrical connection",
      "value": "60 amp"
    }
  ],
  "reviews": {
    "rating": null,
    "count": 0,
    "source": "Manufacturer product catalog"
  },
  "manufacturerUrl": "https://sweatyyetisauna.com/product/plunge-max/",
  "affiliateUrl": "https://sweatyyetisauna.com/?sld=225",
  "discountCode": "formaprivatewellness5"
},
]

// ==========================================
// PRODUCT LOOKUP FUNCTIONS
// ==========================================

export function getProductById(id: string) {
  return products.find((product) => product.id === id)
}

export function getProductsByCollection(collection: Collection) {
  return products.filter(
    (product) => product.collection === collection
  )
}