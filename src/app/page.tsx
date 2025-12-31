'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Phone, Mail, MapPin, Facebook, Instagram, Clock, Star, ChevronRight, Menu, X } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-orange-600 transition-colors">Beranda</a>
              <a href="#menu" className="text-gray-700 hover:text-orange-600 transition-colors">Menu</a>
              <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors">Tentang</a>
              <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-colors">Kontak</a>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Pesan Sekarang
              </Button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Beranda</a>
              <a href="#menu" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Menu</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Tentang</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Kontak</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Facebook className="w-4 h-4 mr-2" />
                Diiklankan di Meta Ads
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  IIN ROINAH
                </span>
                <br />
                <span className="text-3xl lg:text-4xl text-gray-700">
                  Kuliner Keliling Terbaik
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Nikmati berbagai makanan dan minuman lezat langsung dari lokasi kami! 
                Penyediaan makanan keliling terpercaya di Cikijing, Majalengka.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  0852-8570-3497
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  Lihat Menu
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>

              <div className="flex items-center gap-6 mt-8">
                <div className="flex items-center">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="ml-2 text-gray-700 font-medium">5.0</span>
                </div>
                <div className="text-gray-600">
                  <span className="font-semibold">500+</span> Pelanggan Puas
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl transform rotate-3"></div>
              <Card className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-orange-400 via-red-400 to-pink-400 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold">IR</span>
                    </div>
                    <h3 className="text-2xl font-bold">IIN ROINAH</h3>
                    <p className="text-white/90">Kuliner Keliling</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center text-gray-700">
                      <Clock className="w-5 h-5 mr-3 text-orange-500" />
                      <span>Buka Setiap Hari</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <MapPin className="w-5 h-5 mr-3 text-blue-500" />
                      <span className="text-sm">Cikijing, Majalengka</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Phone className="w-5 h-5 mr-3 text-green-500" />
                      <span>0852-8570-3497</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">IIN ROINAH</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami menghadirkan pengalaman kuliner terbaik langsung ke lokasi Anda
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Layanan Keliling</h3>
              <p className="text-gray-600">
                Kami datang langsung ke lokasi Anda dengan berbagai pilihan makanan dan minuman lezat
              </p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Kualitas Terjamin</h3>
              <p className="text-gray-600">
                Bahan-bahan pilihan dengan cita rasa yang konsisten dan memuaskan
              </p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Selalu Tersedia</h3>
              <p className="text-gray-600">
                Buka setiap hari dengan jam operasional fleksibel untuk melayani kebutuhan Anda
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Menu Preview Section */}
      <section id="menu" className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Menu Favorit Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Berbagai pilihan makanan dan minuman yang siap memanjakan lidah Anda
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Nasi Goreng Special", price: "Rp 15.000", category: "Makanan" },
              { name: "Mie Ayam", price: "Rp 12.000", category: "Makanan" },
              { name: "Es Teh Manis", price: "Rp 5.000", category: "Minuman" },
              { name: "Es Jeruk", price: "Rp 6.000", category: "Minuman" },
              { name: "Bakso Urat", price: "Rp 13.000", category: "Makanan" },
              { name: "Soto Ayam", price: "Rp 14.000", category: "Makanan" },
              { name: "Kopi Hitam", price: "Rp 4.000", category: "Minuman" },
              { name: "Air Mineral", price: "Rp 3.000", category: "Minuman" }
            ].map((item, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-32 bg-gradient-to-br from-orange-400 to-red-400"></div>
                <CardContent className="p-4">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-gray-900 mt-2">{item.name}</h3>
                  <p className="text-orange-600 font-bold">{item.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Lihat Menu Lengkap
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Tentang <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">IIN ROINAH</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                IIN ROINAH adalah usaha penyediaan makanan dan minuman keliling yang telah melayani 
                masyarakat Cikijing, Majalengka dengan dedikasi tinggi. Kami mengutamakan kualitas, 
                rasa, dan kepuasan pelanggan dalam setiap sajian yang kami hadirkan.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Dengan pengalaman bertahun-tahun, kami memahami selera lokal dan selalu berinovasi 
                untuk memberikan yang terbaik bagi pelanggan setia kami.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-3xl font-bold text-orange-600 mb-2">500+</h3>
                  <p className="text-gray-600">Pelanggan Puas</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-blue-600 mb-2">5+</h3>
                  <p className="text-gray-600">Tahun Pengalaman</p>
                </div>
              </div>
            </div>
            
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50">
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-4">Informasi Kontak</h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 mr-3 text-orange-500 mt-1" />
                      <div>
                        <p className="text-gray-700">BLOK CIJAUH RT:01 RW:06</p>
                        <p className="text-gray-700">DESA SINDANGPANJI KEC:CIKIJING</p>
                        <p className="text-gray-700">KAB:MAJALENGKA, Jawa Barat</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 mr-3 text-green-500" />
                      <span className="text-gray-700">0852-8570-3497</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-bold text-gray-900 mb-4">Jam Operasional</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Senin - Minggu</span>
                      <span className="text-gray-900 font-medium">08:00 - 21:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Siap Menikmati Kuliner Terbaik?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk pesanan atau informasi lebih lanjut tentang lokasi kami hari ini!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Phone className="w-5 h-5 mr-2" />
              0852-8570-3497
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Facebook className="w-5 h-5 mr-2" />
              Follow di Facebook
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Hubungi Kami
            </h2>
            <p className="text-xl text-gray-600">
              Kami siap melayani kebutuhan kuliner Anda
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Telepon</h3>
              <p className="text-gray-600 mb-4">Hubungi kami untuk pesanan</p>
              <a href="tel:085285703497" className="text-orange-600 font-bold hover:text-orange-700">
                0852-8570-3497
              </a>
            </Card>
            
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Lokasi</h3>
              <p className="text-gray-600 mb-4">Cikijing, Majalengka</p>
              <p className="text-sm text-gray-500">
                BLOK CIJAUH RT:01 RW:06<br />
                DESA SINDANGPANJI
              </p>
            </Card>
            
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Jam Buka</h3>
              <p className="text-gray-600 mb-4">Setiap Hari</p>
              <p className="text-gray-900 font-medium">
                08:00 - 21:00 WIB
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">IR</span>
                </div>
                <h3 className="text-xl font-bold">IIN ROINAH</h3>
              </div>
              <p className="text-gray-400">
                Penyediaan makanan dan minuman keliling terbaik di Cikijing, Majalengka.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Makanan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Minuman</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pesan Antar</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Ikuti Kami</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center hover:from-purple-700 hover:to-pink-700 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 IIN ROINAH. All rights reserved. | Diiklankan dengan Meta Ads</p>
          </div>
        </div>
      </footer>
    </div>
  )
}