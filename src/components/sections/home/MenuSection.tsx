'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_MENU = {
  title: 'Our Authentic Menu',
  subtitle: 'Traditional Moroccan Cuisine',
  description: 'Discover the rich flavors of Morocco with our carefully crafted dishes, prepared using traditional recipes and the finest ingredients.',
  searchPlaceholder: 'Search our menu...',
  categories: [
    {
      name: 'Tagines',
      items: [
        {
          id: 1,
          name: 'Chicken Tagine with Preserved Lemons',
          description: 'Tender chicken slow-cooked with preserved lemons, olives, and aromatic spices in our traditional clay tagine.',
          price: '$28',
          image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=2072&auto=format&fit=crop',
          imageAlt: 'Traditional Moroccan chicken tagine with preserved lemons',
          dietary: ['Gluten-Free'],
          spiceLevel: 'Mild'
        },
        {
          id: 2,
          name: 'Lamb Tagine with Apricots',
          description: 'Succulent lamb braised with dried apricots, almonds, and warm spices. A perfect balance of sweet and savory.',
          price: '$32',
          image: 'https://images.unsplash.com/photo-1574653853027-5d6b2708d8d8?q=80&w=2070&auto=format&fit=crop',
          imageAlt: 'Moroccan lamb tagine with apricots and almonds',
          dietary: ['Gluten-Free'],
          spiceLevel: 'Medium'
        },
        {
          id: 3,
          name: 'Vegetable Tagine',
          description: 'Seasonal vegetables, chickpeas, and dried fruits cooked in aromatic spices. A hearty vegetarian delight.',
          price: '$24',
          image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?q=80&w=2081&auto=format&fit=crop',
          imageAlt: 'Colorful Moroccan vegetable tagine',
          dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
          spiceLevel: 'Mild'
        }
      ]
    },
    {
      name: 'Couscous',
      items: [
        {
          id: 4,
          name: 'Royal Couscous',
          description: 'Traditional steamed couscous served with tender lamb, chicken, merguez sausage, and seven vegetables.',
          price: '$35',
          image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?q=80&w=2069&auto=format&fit=crop',
          imageAlt: 'Royal couscous with mixed meats and vegetables',
          dietary: [],
          spiceLevel: 'Medium'
        },
        {
          id: 5,
          name: 'Vegetarian Couscous',
          description: 'Fluffy couscous with seasonal vegetables, chickpeas, and raisins in a fragrant vegetable broth.',
          price: '$26',
          image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=2070&auto=format&fit=crop',
          imageAlt: 'Vegetarian couscous with colorful vegetables',
          dietary: ['Vegetarian'],
          spiceLevel: 'Mild'
        }
      ]
    },
    {
      name: 'Grilled Specialties',
      items: [
        {
          id: 6,
          name: 'Mixed Grill Platter',
          description: 'Assorted grilled meats including lamb kebabs, chicken skewers, and merguez sausage with rice and salad.',
          price: '$38',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop',
          imageAlt: 'Mixed grill platter with various Moroccan meats',
          dietary: ['Gluten-Free'],
          spiceLevel: 'Medium'
        },
        {
          id: 7,
          name: 'Grilled Sea Bass',
          description: 'Fresh sea bass marinated in chermoula sauce, grilled to perfection and served with saffron rice.',
          price: '$34',
          image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070&auto=format&fit=crop',
          imageAlt: 'Grilled sea bass with Moroccan spices',
          dietary: ['Gluten-Free'],
          spiceLevel: 'Mild'
        }
      ]
    },
    {
      name: 'Desserts',
      items: [
        {
          id: 8,
          name: 'Baklava',
          description: 'Layers of crispy phyllo pastry filled with honey, almonds, and pistachios. A sweet ending to your meal.',
          price: '$12',
          image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?q=80&w=2070&auto=format&fit=crop',
          imageAlt: 'Traditional Moroccan baklava with nuts and honey',
          dietary: ['Vegetarian'],
          spiceLevel: 'None'
        },
        {
          id: 9,
          name: 'Orange Blossom Crème Brûlée',
          description: 'Classic French dessert with a Moroccan twist, infused with orange blossom water and topped with caramelized sugar.',
          price: '$14',
          image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?q=80&w=2070&auto=format&fit=crop',
          imageAlt: 'Orange blossom crème brûlée with caramelized top',
          dietary: ['Vegetarian', 'Gluten-Free'],
          spiceLevel: 'None'
        }
      ]
    }
  ]
} as const;

type MenuProps = Partial<typeof DEFAULT_MENU>;

export default function MenuSection(props: MenuProps) {
  const config = { ...DEFAULT_MENU, ...props };
  const [searchTerm, setSearchTerm] = useState('');

  // Flatten all items for searching
  const allItems = useMemo(() => {
    return config.categories.flatMap(category => 
      category.items.map(item => ({ ...item, category: category.name }))
    );
  }, [config.categories]);

  // Filter items based on search term
  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return allItems;
    
    const term = searchTerm.toLowerCase();
    return allItems.filter(item => 
      item.name.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term) ||
      item.dietary.some(diet => diet.toLowerCase().includes(term))
    );
  }, [allItems, searchTerm]);

  // Group filtered items by category
  const filteredCategories = useMemo(() => {
    const categoryMap = new Map();
    
    filteredItems.forEach(item => {
      if (!categoryMap.has(item.category)) {
        categoryMap.set(item.category, []);
      }
      categoryMap.get(item.category).push(item);
    });
    
    return Array.from(categoryMap.entries()).map(([name, items]) => ({ name, items }));
  }, [filteredItems]);

  const getDietaryColor = (dietary: string) => {
    switch (dietary.toLowerCase()) {
      case 'vegetarian': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'vegan': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200';
      case 'gluten-free': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const getSpiceLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'mild': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'medium': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'hot': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  return (
    <section id="menu" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-2">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="description">{config.description}</span>
          </p>
          
          {/* Search Field */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder={config.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 text-base"
              data-editable="searchPlaceholder"
            />
          </div>
        </div>

        {/* Menu Items */}
        {filteredCategories.length > 0 ? (
          <div className="space-y-16">
            {filteredCategories.map((category) => (
              <div key={category.name}>
                <h3 className="text-3xl font-bold text-foreground mb-8 text-center">
                  {category.name}
                </h3>
                <div className="grid gap-8 md:gap-12">
                  {category.items.map((item) => (
                    <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                      <div className="grid md:grid-cols-2 gap-0">
                        {/* Image */}
                        <div className="relative h-64 md:h-full">
                          <Image
                            src={item.image}
                            alt={item.imageAlt}
                            fill
                            className="object-cover"
                            data-editable-src={`categories[${config.categories.findIndex(cat => cat.name === category.name)}].items[${category.items.findIndex(i => i.id === item.id)}].image`}
                          />
                        </div>
                        
                        {/* Content */}
                        <CardContent className="p-8 flex flex-col justify-center">
                          <div className="flex justify-between items-start mb-4">
                            <h4 className="text-2xl font-bold text-foreground">
                              <span data-editable={`categories[${config.categories.findIndex(cat => cat.name === category.name)}].items[${category.items.findIndex(i => i.id === item.id)}].name`}>
                                {item.name}
                              </span>
                            </h4>
                            <span className="text-2xl font-bold text-primary ml-4">
                              <span data-editable={`categories[${config.categories.findIndex(cat => cat.name === category.name)}].items[${category.items.findIndex(i => i.id === item.id)}].price`}>
                                {item.price}
                              </span>
                            </span>
                          </div>
                          
                          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                            <span data-editable={`categories[${config.categories.findIndex(cat => cat.name === category.name)}].items[${category.items.findIndex(i => i.id === item.id)}].description`}>
                              {item.description}
                            </span>
                          </p>
                          
                          {/* Badges */}
                          <div className="flex flex-wrap gap-2">
                            {item.dietary.map((diet, idx) => (
                              <Badge key={idx} className={getDietaryColor(diet)}>
                                {diet}
                              </Badge>
                            ))}
                            {item.spiceLevel !== 'None' && (
                              <Badge className={getSpiceLevelColor(item.spiceLevel)}>
                                {item.spiceLevel} Spice
                              </Badge>
                            )}
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">
              No menu items found matching "{searchTerm}". Try a different search term.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}