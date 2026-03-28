// src/firebase/seed.js
// Ejecutar UNA sola vez para cargar los productos a Firestore:
// Importar y llamar seedProducts() desde, por ejemplo, un useEffect temporal en App.jsx

import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from './config';

const products = [
  {
    title: 'Reloj Automático Noir',
    price: 89999,
    stock: 8,
    category: 'relojes',
    description: 'Movimiento automático de 25 joyas. Caja de acero inoxidable 316L. Cristal de zafiro anti-reflejo. Resistente al agua 50m. Correa de cuero genuino.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
  },
  {
    title: 'Collar Cadena Veneciana',
    price: 24500,
    stock: 15,
    category: 'joyeria',
    description: 'Cadena veneciana en plata 925 bañada en oro 18k. Largo 45cm. Ancho 2mm. Cierre langosta. Ideal para usar sola o con colgante.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80',
  },
  {
    title: 'Cartera Piel Premium',
    price: 57800,
    stock: 5,
    category: 'accesorios',
    description: 'Cartera de cuero genuino grano fino. Compartimento principal con cierre. 4 bolsillos interiores. Correa ajustable. Color: cognac.',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
  },
  {
    title: 'Gafas Sol Aviador',
    price: 18900,
    stock: 20,
    category: 'accesorios',
    description: 'Montura metálica dorada con lentes polarizadas en degradé marrón. Protección UV400. Estuche y paño incluidos.',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80',
  },
  {
    title: 'Pulsera Cuero Trenzado',
    price: 9800,
    stock: 30,
    category: 'joyeria',
    description: 'Pulsera artesanal de cuero trenzado con cierre de acero inoxidable. Ajustable. Disponible en negro y marrón.',
    image: 'https://images.unsplash.com/photo-1573408301185-9519f94815b8?w=600&q=80',
  },
  {
    title: 'Reloj Cronógrafo Bronce',
    price: 124900,
    stock: 3,
    category: 'relojes',
    description: 'Cronógrafo de cuarzo con caja de bronce que desarrolla pátina única. Esfera azul sunray. Correa NATO intercambiable.',
    image: 'https://images.unsplash.com/photo-1548171915-f7aef02c8f93?w=600&q=80',
  },
  {
    title: 'Anillo Banda Plata',
    price: 14200,
    stock: 12,
    category: 'joyeria',
    description: 'Banda minimalista en plata 925 acabado satinado. Ancho 4mm. Disponible en tallas 14 a 24. Apto para uso diario.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80',
  },
  {
    title: 'Billetera Slim Carbono',
    price: 22100,
    stock: 18,
    category: 'accesorios',
    description: 'Billetera ultra slim de fibra de carbono. Capacidad: 8 tarjetas + billetes. Bloqueo RFID. Peso: 28g.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
  },
];

export async function seedProducts() {
  const ref = collection(db, 'products');
  const existing = await getDocs(ref);
  if (!existing.empty) {
    console.log('Products already seeded.');
    return;
  }
  for (const product of products) {
    await addDoc(ref, product);
  }
  console.log('Seeded', products.length, 'products.');
}
