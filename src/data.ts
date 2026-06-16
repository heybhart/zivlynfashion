import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'n1',
    name: 'Aurelia Solis Choker Necklace',
    price: 3499,
    category: 'necklaces',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'An exquisitely structured choker necklace showcasing fluid sun-inspired link panels hand-forged in premium sterling brass and finished with double-layer 18k Champagne gold. Perfect for transition styling from daytime high-society events to serene candlelit evenings.',
    materials: '18k Champagne Gold Plated Sterling Brass, High-Grade AAA+ Cubic Zirconia crystals, hypoallergenic protective sealant.',
    care: 'Store in airtight Zivlyn pouch. Avoid direct exposure to perfume, hair sprays, and sanitizers. Wipe gently with the provided micro-lint soft cloth after use.',
    shipping: 'Complimentary shipping across India. Ships within 24-48 business hours with tracking details dispatched via mail.',
    sku: 'ZIV-NE-SOL-092',
    rating: 4.8,
    reviewsCount: 34,
    bestSeller: true,
    newArrival: true,
    reviews: [
      { id: 'r1', author: 'Ananya Sharma', rating: 5, date: '2026-05-12', comment: 'Absolutely breathtaking! The polish is incredibly high-end and feels heavy like real custom-molded gold. Best purchase!' },
      { id: 'r2', author: 'Ritu Verma', rating: 4, date: '2026-05-28', comment: 'Beautiful piece of jewelry. Perfectly accents my high-collared dresses.' }
    ]
  },
  {
    id: 'n2',
    name: 'Majestic Pearl Droplet Pendant',
    price: 2199,
    category: 'necklaces',
    images: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A delicate single-strand adjustable fine chain with an elegant baroque pearl droplet dangling gracefully. Each pearl is selected for its bespoke, unique organic form and high lustrous finish.',
    materials: 'Genuine grade-A organic baroque freshwater pearl, 18k micro-gold plating on premium silver-alloy base.',
    care: 'Keep away from moisture and chlorinated water. Clean with a dry cotton swab. Do not use chemical abrasive cleaners.',
    shipping: 'Dispatched in luxurious Zivlyn slide-box accompanied by an authenticity certificate.',
    sku: 'ZIV-NE-PRL-014',
    rating: 4.9,
    reviewsCount: 18,
    popular: true,
    reviews: [
      { id: 'r3', author: 'Meera Nair', rating: 5, date: '2026-04-10', comment: 'Matches perfectly with simple linen sarees. The baroque pearl has beautiful warm undertones.' }
    ]
  },
  {
    id: 'e1',
    name: 'Celestia Starburst Hoop Earrings',
    price: 1899,
    category: 'earrings',
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Glamorous hoop statement earrings encrusted with microscopic diamond-cut cubic zirconia, ending with a swinging starburst fixture that catches the light beautifully on every turn.',
    materials: 'Micro-pave AAA Cz Crystals, 22k gold flashed brass alloys, premium secure click-posts.',
    care: 'Wipe down sweat and cosmetic residue before storing. Keep in custom compartmentalized jewelry tray.',
    shipping: 'Ships in secure shock-absorbent packaging within 2 business days.',
    sku: 'ZIV-ER-CEL-382',
    rating: 4.7,
    reviewsCount: 42,
    bestSeller: true,
    reviews: [
      { id: 'r4', author: 'Kriti Sen', rating: 5, date: '2026-06-01', comment: 'They sparkle like actual diamonds! Wore them to an office cocktail mixer and got compliments all night.' }
    ]
  },
  {
    id: 'e2',
    name: 'Grace Empress Emerald Drop Earrings',
    price: 2499,
    category: 'earrings',
    images: [
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Evoking royal vintage splendor, these classic long drops feature oval simulated emerald gemstones nestled within a delicate crown halo of polished crystals.',
    materials: 'Deep forest green simulated premium emerald quartz, micro-pave zirconia, 18k yellow gold-plated safety hooks.',
    care: 'Store in soft satin bags. Do not submerge in jewelry bath solution.',
    shipping: 'Hand-packed in signature gift boxes with protective cushioning.',
    sku: 'ZIV-ER-EME-119',
    rating: 4.6,
    reviewsCount: 22,
    newArrival: true,
    reviews: [
      { id: 'r5', author: 'Shreya Ghoshal', rating: 4.5, date: '2026-05-19', comment: 'The green is deep and luxurious. Very lightweight and doesn\'t drag the ears down at all.' }
    ]
  },
  {
    id: 'r1',
    name: 'Eternal Facet Eternity Ring',
    price: 1499,
    category: 'rings',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A beautiful band of flawless bezel-set princess-cut crystals that run seamlessly in a continuous, endless stream of exquisite shimmering facets.',
    materials: 'Premium brass alloy, bezel-wrapped structural facets, 18k heavy electroplated gold plating.',
    care: 'Remove during washing hands, bathing or heavy manual cleaning to protect gold plating from soap residue build-up.',
    shipping: 'Available in US Sizes 6, 7 and 8. Select your size prior to cart additions.',
    sku: 'ZIV-RG-ETE-220',
    rating: 4.8,
    reviewsCount: 50,
    popular: true,
    reviews: [
      { id: 'r6', author: 'Prisha Mehta', rating: 5, date: '2026-05-02', comment: 'Simple, chic, looks amazing stacked with other rings. High worth for money!' }
    ]
  },
  {
    id: 'r2',
    name: 'Solitaire Crown Marquise Ring',
    price: 1999,
    category: 'rings',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A dramatic marquise-cut solitaire focal gemstone framed with dynamic vintage sunray prongs for an outstanding structural look that elongates the fingers. An imitation masterpiece.',
    materials: 'Bespoke central Marquise Faceted Solitaire Crystal, micro-plated 14k champagne gold.',
    care: 'Avoid wearing during swimming or workouts. Clean with a premium polishing cloth.',
    shipping: 'Ships in a beautiful ring velvet-slot vault.',
    sku: 'ZIV-RG-MAR-088',
    rating: 4.9,
    reviewsCount: 29,
    newArrival: true,
    reviews: [
      { id: 'r7', author: 'Neha Jha', rating: 5, date: '2026-06-11', comment: 'The diamond shape catches so much fire. Looks ten times more expensive than ₹2000.' }
    ]
  },
  {
    id: 'b1',
    name: 'Gilded Filigree Kada Bangle',
    price: 2799,
    category: 'bangles',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Inspired by traditional royal artisan heritage, this ornate rigid kada bangle carries exquisite filigree engravings that encase a flexible hinged screw closure.',
    materials: 'Solid jeweler alloy, 22k heavy micro gold plating, smooth hand-polished inside rails.',
    care: 'Avoid getting wet. Wipe with warm, clean microfibre cloth to renew luster.',
    shipping: 'Sized symmetrically in Indian standard bangle size 2.4, 2.6 and 2.8 with easy hinge closures.',
    sku: 'ZIV-BA-FIL-911',
    rating: 4.7,
    reviewsCount: 15,
    popular: true,
    reviews: [
      { id: 'r8', author: 'Deepika K.', rating: 4, date: '2026-04-20', comment: 'Elegant antique look. The screw is very strong and provides amazing safety.' }
    ]
  },
  {
    id: 'b2',
    name: 'Modernist Chevron Chain Link Bangle',
    price: 1699,
    category: 'bangles',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Sleek, minimalist chevron structured bangle that wraps the wrist with modern confidence. Layer this design or wear it solo to polish casual professional apparel.',
    materials: 'High-tensile spring brass, triple-layered 18k gold plating, secure magnetic side latch.',
    care: 'Do not twist or bend excessively. Store flat in custom drawer dividers.',
    shipping: 'Packaged in beautiful premium storage gift wrapping.',
    sku: 'ZIV-BA-CHV-447',
    rating: 4.5,
    reviewsCount: 16,
    reviews: [
      { id: 'r9', author: 'Aditi Roy', rating: 4, date: '2026-05-30', comment: 'Very chic. Excellent for daily wear to my studio. Latch holds tight.' }
    ]
  },
  {
    id: 's1',
    name: 'Viceroy Kundan Bridal jewelry Set',
    price: 6999,
    category: 'sets',
    images: [
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'An expansive festive jewelry set containing a heavy tiered Kundan-choker layout with rich red and green bead droplets, paired with premium matching jhumkas and a royal tikka.',
    materials: 'Handcrafted premium glass Kundan stones, high quality cultured glass droplets, premium thread tie strings for length adjustments.',
    care: 'Store in airtight containers only. Keep strictly dry. Protect from damp wardrobes or cosmetics.',
    shipping: 'Insured express shipping across India. Comes in exclusive wooden-bound royal jewelry locker box.',
    sku: 'ZIV-ST-KUN-808',
    rating: 4.9,
    reviewsCount: 23,
    bestSeller: true,
    reviews: [
      { id: 'r10', author: 'Priyanka Chopra', rating: 5, date: '2026-05-15', comment: 'Extremely stunning set! Wore it to my brother\'s wedding. Absolute eye grabber, got endless inquiries about it.' }
    ]
  },
  {
    id: 's2',
    name: 'La Rosa Champagne Set',
    price: 4599,
    category: 'sets',
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A modern matching combination of a stunning teardrop crystal collar necklace and matching stud earrings styled in the spirit of elegant Parisian rose gardens.',
    materials: 'Sterling pewter base, flawless grade AAA Marquise crystals, premium rose-gold/champagne gold micro plating.',
    care: 'Wipe meticulously after perfume applications on the neck. Always make jewelry the last thing you put on and first thing you take off.',
    shipping: 'Wrapped with deluxe ribbon inside a velvet interior slide-drawer rigid box.',
    sku: 'ZIV-ST-ROS-043',
    rating: 4.8,
    reviewsCount: 19,
    newArrival: true,
    reviews: [
      { id: 'r11', author: 'Tanya Singh', rating: 5, date: '2026-06-03', comment: 'Simply gorgeous pairing of rose golds and glittering champagne diamonds.' }
    ]
  },
  {
    id: 'n3',
    name: 'Elysian Ivy Leaf Statement Collar',
    price: 3999,
    category: 'necklaces',
    images: [
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A luxurious fluid necklace that lies perfectly along the collarbone, featuring hundreds of tiny crystal ivy leaves woven together in a seamless glittering carpet.',
    materials: '18k Champagne gold plating, multi-linked brass alloy mesh, micro cubic zirconia gems.',
    care: 'Store absolutely flat to avoid pulling links. Clear gentle dust with a soft brush.',
    shipping: 'Comes in flat custom-sized foam casing inside deep plum rigid box.',
    sku: 'ZIV-NE-IVY-110',
    rating: 4.7,
    reviewsCount: 12,
    reviews: [
      { id: 'r12', author: 'Ishita Gupta', rating: 5, date: '2026-05-24', comment: 'Lies extremely beautifully on the chest, doesn\'t flip around. Very glittering!' }
    ]
  },
  {
    id: 'e3',
    name: 'Dione Baroque Tassel Earrings',
    price: 1999,
    category: 'earrings',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Playful yet sophisticated chandelier earrings falling into multiple fine strings of luxury micro-champagne gold beads capped by baroque pearl drops.',
    materials: 'Genuine freshwater pearls, micro-bead high grade brass alloy tassels, 18k Champagne Gold plating.',
    care: 'Place on soft velvet beds. Do not roll into small compartments where the tassels might crimp.',
    shipping: 'Dispatched immediately. Signature slide box wrap included.',
    sku: 'ZIV-ER-TAS-621',
    rating: 4.6,
    reviewsCount: 14,
    reviews: [
      { id: 'r13', author: 'Radhika S.', rating: 4.5, date: '2026-04-18', comment: 'Extremely whimsical and elegant. High quality pearls in gorgeous dangling tassels.' }
    ]
  }
];
