'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Search, Star, Clock, Leaf, Coffee, Utensils, ShoppingCart, Phone } from 'lucide-react'
import Link from 'next/link'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const menuItems = [
    // Makanan Berat
    { id: 1, name: 'Nasi Goreng Special', price: 15000, category: 'makanan', subcategory: 'berat', description: 'Nasi goreng dengan telur mata sapi, ayam suwir, dan kerupuk', rating: 4.8, prepTime: '15 menit', isPopular: true },
    { id: 2, name: 'Mie Ayam', price: 12000, category: 'makanan', subcategory: 'berat', description: 'Mie ayam dengan pangsit rebus dan goreng', rating: 4.7, prepTime: '10 menit', isPopular: true },
    { id: 3, name: 'Bakso Urat', price: 13000, category: 'makanan', subcategory: 'berat', description: 'Bakso urat dengan mie dan kuah kaldu sapi', rating: 4.9, prepTime: '10 menit', isPopular: true },
    { id: 4, name: 'Soto Ayam', price: 14000, category: 'makanan', subcategory: 'berat', description: 'Soto ayam dengan suwiran ayam dan telur rebus', rating: 4.6, prepTime: '15 menit' },
    { id: 5, name: 'Nasi Rames', price: 13000, category: 'makanan', subcategory: 'berat', description: 'Nasi dengan lauk pilihan sayur dan tempe/tahu', rating: 4.5, prepTime: '10 menit' },
    { id: 6, name: 'Gado-Gado', price: 12000, category: 'makanan', subcategory: 'berat', description: 'Sayuran segar dengan bumbu kacang dan kerupuk', rating: 4.4, prepTime: '10 menit' },
    
    // Makanan Ringan
    { id: 7, name: 'Batagor', price: 8000, category: 'makanan', subcategory: 'ringan', description: 'Bakso tahu goreng dengan bumbu kacang', rating: 4.6, prepTime: '8 menit', isPopular: true },
    { id: 8, name: 'Siomay', price: 7000, category: 'makanan', subcategory: 'ringan', description: 'Siomay ikan dengan sayuran dan bumbu kacang', rating: 4.5, prepTime: '8 menit' },
    { id: 9, name: 'Tahu Isi', price: 5000, category: 'makanan', subcategory: 'ringan', description: 'Tahu goreng dengan isian sayuran', rating: 4.3, prepTime: '5 menit' },
    { id: 10, name: 'Tempe Mendoan', price: 6000, category: 'makanan', subcategory: 'ringan', description: 'Tempe tipis goreng dengan cabai', rating: 4.4, prepTime: '5 menit' },
    { id: 11, name: 'Pisang Goreng', price: 7000, category: 'makanan', subcategory: 'ringan', description: 'Pisang goreng crispy dengan madu', rating: 4.7, prepTime: '8 menit' },
    
    // Minuman Dingin
    { id: 12, name: 'Es Teh Manis', price: 5000, category: 'minuman', subcategory: 'dingin', description: 'Teh manis dingin dengan es batu', rating: 4.8, prepTime: '3 menit', isPopular: true },
    { id: 13, name: 'Es Jeruk', price: 6000, category: 'minuman', subcategory: 'dingin', description: 'Jeruk segar peras dengan es batu', rating: 4.7, prepTime: '5 menit' },
    { id: 14, name: 'Es Campur', price: 10000, category: 'minuman', subcategory: 'dingin', description: 'Campuran buah dan cincau dengan susu', rating: 4.9, prepTime: '5 menit', isPopular: true },
    { id: 15, name: 'Es Cendol', price: 8000, category: 'minuman', subcategory: 'dingin', description: 'Cendol dengan santan dan gula merah', rating: 4.6, prepTime: '5 menit' },
    { id: 16, name: 'Es Dawet', price: 8000, category: 'minuman', subcategory: 'dingin', description: 'Dawet ayu dengan santan dan gula merah', rating: 4.5, prepTime: '5 menit' },
    
    // Minuman Panas
    { id: 17, name: 'Kopi Hitam', price: 4000, category: 'minuman', subcategory: 'panas', description: 'Kopi hitam tubruk asli', rating: 4.6, prepTime: '3 menit' },
    { id: 18, name: 'Teh Hangat', price: 3000, category: 'minuman', subcategory: 'panas', description: 'Teh manis hangat', rating: 4.5, prepTime: '2 menit' },
    { id: 19, name: 'Susu Jahe', price: 7000, category: 'minuman', subcategory: 'panas', description: 'Susu dengan jahe dan madu', rating: 4.7, prepTime: '5 menit' },
    { id: 20, name: 'Wedang Uwuh', price: 8000, category: 'minuman', subcategory: 'panas', description: 'Minuman herbal rempah khas Yogyakarta', rating: 4.4, prepTime: '8 menit' },
    
    // Lainnya
    { id: 21, name: 'Air Mineral', price: 3000, category: 'minuman', subcategory: 'lainnya', description: 'Air mineral kemasan 600ml', rating: 4.0, prepTime: '1 menit' },
    { id: 22, name: 'Buah Potong', price: 10000, category: 'makanan', subcategory: 'lainnya', description: 'Campuran buah segar musiman', rating: 4.8, prepTime: '5 menit' },
    { id: 23, name: 'Puding', price: 7000, category: 'makanan', subcategory: 'lainnya', description: 'Puding dengan vla susu', rating: 4.5, prepTime: '2 menit' },
  ]

  const categories = [
    { id: 'all', name: 'Semua Menu', icon: Utensils },
    { id: 'makanan', name: 'Makanan', icon: Utensils },
    { id: 'minuman', name: 'Minuman', icon: Coffee },
  ]

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">IR</span>
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                IIN ROINAH
              </h1>
            </div>
            
            <Link href="/">
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Utensils className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Menu <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">IIN ROINAH</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nikmati berbagai pilihan makanan dan minuman lezat dengan harga terjangkau. 
              Semua hidangan dibuat dengan bahan-bahan segar dan cita rasa autentik.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari menu favorit Anda..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-full focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-full shadow-md p-2 flex space-x-2">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center px-6 py-3 rounded-full transition-all ${
                      activeCategory === category.id
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {category.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Popular Items Banner */}
          <div className="mb-12">
            <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">⭐ Menu Favorit Pelanggan</h3>
                  <p className="text-white/90">Coba menu yang paling banyak dipesan oleh pelanggan setia kami!</p>
                </div>
                <div className="hidden md:block">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full border-2 border-white flex items-center justify-center">
                        <span className="text-xs font-bold">⭐</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-orange-400 via-red-400 to-pink-400 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        {item.category === 'makanan' ? (
                          <Utensils className="w-12 h-12 mx-auto mb-2" />
                        ) : (
                          <Coffee className="w-12 h-12 mx-auto mb-2" />
                        )}
                        <p className="text-sm font-medium opacity-90">{item.category === 'makanan' ? 'Makanan' : 'Minuman'}</p>
                      </div>
                    </div>
                    
                    {item.isPopular && (
                      <div className="absolute top-3 right-3 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                        <Star className="w-3 h-3 mr-1" />
                        Populer
                      </div>
                    )}
                    
                    <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700">
                      {item.subcategory === 'berat' && 'Makanan Berat'}
                      {item.subcategory === 'ringan' && 'Makanan Ringan'}
                      {item.subcategory === 'dingin' && 'Minuman Dingin'}
                      {item.subcategory === 'panas' && 'Minuman Panas'}
                      {item.subcategory === 'lainnya' && 'Lainnya'}
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-gray-900 text-lg group-hover:text-orange-600 transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                      {item.rating}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center text-xs text-gray-500 mb-4">
                    <Clock className="w-3 h-3 mr-1" />
                    {item.prepTime}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-orange-600">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                    <Button size="sm" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white">
                      <ShoppingCart className="w-4 h-4 mr-1" />
                      Pesan
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Menu Tidak Ditemukan</h3>
              <p className="text-gray-600">Coba kata kunci lain atau pilih kategori yang berbeda</p>
            </div>
          )}

          {/* Order Info Section */}
          <div className="mt-20">
            <Card className="p-8 bg-gradient-to-r from-green-50 to-blue-50">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Pemesanan Mudah</h3>
                  <p className="text-gray-600 text-sm">Hubungi 0852-8570-3497 untuk pemesanan cepat</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Siap Saji</h3>
                  <p className="text-gray-600 text-sm">Makanan siap dalam 15 menit atau kurang</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Leaf className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Bahan Segar</h3>
                  <p className="text-gray-600 text-sm">Hanya menggunakan bahan-bahan berkualitas</p>
                </div>
              </div>
            </Card>
          </div>

          {/* CTA Section */}
          <Card className="mt-16 p-12 bg-gradient-to-r from-orange-600 to-red-600 text-white text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Siap Menikmati Menu Favorit Anda?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Pesan sekarang juga dan nikmati hidangan lezat dari <strong>IIN ROINAH</strong>!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:085285703497">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                  <Phone className="w-5 h-5 mr-2" />
                  0852-8570-3497
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
                  Hubungi Kami
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}