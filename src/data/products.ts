// Product data for Juuka Exports
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  minOrder: string;
  packaging: string;
  origin: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Coffee Beans',
    slug: 'coffee-beans',
    category: 'Coffee',
    description: 'Premium Ugandan Arabica and Robusta coffee beans, carefully sourced from the fertile highlands of Uganda. Our coffee is known for its rich flavor, aroma, and export-quality standards.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=600&fit=crop',
    minOrder: '1 Metric Ton',
    packaging: 'Gunny bags, Vacuum sealed',
    origin: 'Mount Rwenzori, Uganda',
  },
  {
    id: '2',
    name: 'Green Coffee Beans',
    slug: 'green-coffee',
    category: 'Coffee',
    description: 'High-quality green coffee beans for international markets. Sustainably sourced from Ugandan farmers, perfect for roasting facilities worldwide.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=600&fit=crop',
    minOrder: '5 Metric Tons',
    packaging: '60kg Gunny bags',
    origin: 'Uganda',
  },
  {
    id: '3',
    name: 'Avocado',
    slug: 'avocado',
    category: 'Fruits',
    description: 'Fresh, organically grown Hass and Fuerte avocado varieties. Rich in nutrients and perfect for international export to European and Middle Eastern markets.',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=800&h=600&fit=crop',
    minOrder: '500 kg',
    packaging: 'Carton boxes',
    origin: 'Western Uganda',
  },
  {
    id: '4',
    name: 'Jackfruit',
    slug: 'jackfruit',
    category: 'Fruits',
    description: 'Fresh jackfruit from Ugandan farms. Known for its sweet taste and versatility. Ideal for fresh consumption and processing industries.',
    image: '/jack.jpg',
    minOrder: '1 Metric Ton',
    packaging: 'Crate packaging',
    origin: 'Central Uganda',
  },
  {
    id: '5',
    name: 'Matooke (Bananas)',
    slug: 'matooke',
    category: 'Fruits',
    description: 'Premium green cooking bananas (Matooke), a staple food in East Africa. Sustainably grown and processed for export to regional and international markets.',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800&h=600&fit=crop',
    minOrder: '2 Metric Tons',
    packaging: 'Bunches in cartons',
    origin: 'Southwestern Uganda',
  },
  {
    id: '6',
    name: 'Groundnuts (Peanuts)',
    slug: 'groundnuts',
    category: 'Legumes',
    description: 'High-quality groundnuts, rich in protein and oil content. Carefully sorted and processed for food processing and direct consumption markets.',
    image: '/gnuts.jpg',
    minOrder: '1 Metric Ton',
    packaging: '25kg/50kg bags',
    origin: 'Northern Uganda',
  },
  {
    id: '7',
    name: 'Sugarcane',
    slug: 'sugarcane',
    category: 'Crops',
    description: 'Fresh sugarcane for juice and processing industries. Grown in the warm climate of Uganda, rich in sucrose content.',
    image: '/sugarcane.jpg',
    minOrder: '10 Metric Tons',
    packaging: 'Bundles',
    origin: 'Eastern Uganda',
  },
  {
    id: '8',
    name: 'Mangoes',
    slug: 'mangoes',
    category: 'Fruits',
    description: 'Juicy Kent, Apple, and Tommy Atkins mango varieties. Grown under the Ugandan sun for exceptional sweetness and flavor.',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&h=600&fit=crop',
    minOrder: '1 Metric Ton',
    packaging: 'Carton boxes',
    origin: 'Eastern Uganda',
  },
  {
    id: '9',
    name: 'Black Pepper',
    slug: 'black-pepper',
    category: 'Spices',
    description: 'Premium black peppercorns with intense aroma and pungency. Carefully processed from Ugandan pepper farms.',
    image: '/black pepper.jpg',
    minOrder: '100 kg',
    packaging: 'Jute bags',
    origin: 'Western Uganda',
  },
  {
    id: '10',
    name: 'Fresh Vegetables',
    slug: 'fresh-vegetables',
    category: 'Vegetables',
    description: 'Variety of fresh vegetables including beans, broccoli, spinach, tomatoes, cabbages, carrots, onions, and more. Farm-fresh and export quality.',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=600&fit=crop',
    minOrder: '500 kg',
    packaging: 'Crate packaging',
    origin: 'Various Uganda regions',
  },
  {
    id: '11',
    name: 'Natural Juice Concentrates',
    slug: 'juice-concentrates',
    category: 'Processed',
    description: 'Concentrated juices from mango, pineapple, orange, and passion fruit. No additives, 100% natural.',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&h=600&fit=crop',
    minOrder: '1 Metric Ton',
    packaging: 'Drums/IBC',
    origin: 'Uganda',
  },
];

export const categories = [
  'All',
  'Coffee',
  'Fruits',
  'Legumes',
  'Crops',
  'Spices',
  'Vegetables',
  'Processed',
];
