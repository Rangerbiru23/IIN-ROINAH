'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Users, Award, MapPin, Phone, Clock, Heart, Star, Target } from 'lucide-react'
import Link from 'next/link'

export default function About() {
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
            <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="text-4xl font-bold text-white">IR</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Tentang <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">IIN ROINAH</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Penyediaan makanan dan minuman keliling terpercaya di Cikijing, Majalengka. 
              Kami menghadirkan cita rasa autentik langsung ke lokasi Anda dengan dedikasi 
              dan keahlian yang telah teruji.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Cerita Kami</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <strong>IIN ROINAH</strong> dimulai dari kecintaan terhadap kuliner lokal dan 
                  keinginan untuk memberikan yang terbaik bagi masyarakat Cikijing dan sekitarnya. 
                  Sebagai usaha penyediaan makanan dan minuman keliling, kami memahami betapa 
                  pentingnya kualitas, rasa, dan pelayanan yang memuaskan.
                </p>
                <p>
                  Dengan pengalaman bertahun-tahun dalam industri kuliner, kami telah mengembangkan 
                  resep-resep istimewa yang menjadi favorit pelanggan setia kami. Setiap hidangan 
                  yang kami sajikan dibuat dengan bahan-bahan pilihan dan diproses dengan standar 
                  kebersihan yang tinggi.
                </p>
                <p>
                  Kami tidak hanya menjual makanan, tetapi juga memberikan pengalaman kuliner yang 
                  tak terlupakan. Dari nasi goreng spesial hingga minuman segar, setiap produk 
                  kami adalah wujud dari komitmen kami terhadap kepuasan pelanggan.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl transform rotate-3"></div>
              <Card className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="h-80 bg-gradient-to-br from-orange-400 via-red-400 to-pink-400 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
                      <Heart className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold mb-2">Dibuat dengan Cinta</h3>
                    <p className="text-white/90 text-lg">Setiap hidangan adalah karya seni</p>
                  </div>
                </div>
                <CardContent className="p-8">
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div>
                      <h3 className="text-3xl font-bold text-orange-600 mb-2">5+</h3>
                      <p className="text-gray-600">Tahun Pengalaman</p>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-blue-600 mb-2">500+</h3>
                      <p className="text-gray-600">Pelanggan Puas</p>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-green-600 mb-2">20+</h3>
                      <p className="text-gray-600">Menu Variasi</p>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-purple-600 mb-2">365</h3>
                      <p className="text-gray-600">Hari/Tahun Buka</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Nilai-Nilai Kami
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Prinsip yang memandu setiap hidangan yang kami sajikan
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Dibuat dengan Cinta</h3>
                <p className="text-gray-600">
                  Setiap masakan dibuat dengan sepenuh hati dan perhatian pada detail
                </p>
              </Card>
              
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Kualitas Terbaik</h3>
                <p className="text-gray-600">
                  Hanya menggunakan bahan-bahan segar dan berkualitas tinggi
                </p>
              </Card>
              
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Pelanggan Prioritas</h3>
                <p className="text-gray-600">
                  Kepuasan pelanggan adalah tujuan utama kami
                </p>
              </Card>
              
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Konsistensi</h3>
                <p className="text-gray-600">
                  Rasa dan kualitas yang konsisten setiap saat
                </p>
              </Card>
            </div>
          </div>

          {/* Business Info Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <Card className="p-8 bg-gradient-to-br from-orange-50 to-red-50">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Informasi Bisnis</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Nama Usaha</h4>
                  <p className="text-gray-700 text-lg">IIN ROINAH</p>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Jenis Usaha</h4>
                  <p className="text-gray-700">Penyediaan Makanan dan Minuman Keliling/Tempat Tidak Tetap</p>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Lokasi Operasional</h4>
                  <div className="text-gray-700 space-y-1">
                    <p>BLOK CIJAUH RT:01 RW:06</p>
                    <p>DESA SINDANGPANJI KEC:CIKIJING</p>
                    <p>KAB:MAJALENGKA, Provinsi Jawa Barat</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Jam Operasional</h4>
                  <p className="text-gray-700">Setiap Hari: 08:00 - 21:00 WIB</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Mengapa Memilih Kami</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Award className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900">Pengalaman Teruji</h4>
                    <p className="text-gray-600">Lebih dari 5 tahun melayani masyarakat Cikijing</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <MapPin className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900">Layanan Keliling</h4>
                    <p className="text-gray-600">Kami datang langsung ke lokasi Anda</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Phone className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900">Mudah Dihubungi</h4>
                    <p className="text-gray-600">Pemesanan mudah melalui telepon</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Clock className="w-6 h-6 text-purple-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900">Fleksibel</h4>
                    <p className="text-gray-600">Jam operasional yang disesuaikan dengan kebutuhan pelanggan</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Testimonials Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Apa Kata Pelanggan
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Testimoni dari pelanggan setia <strong>IIN ROINAH</strong>
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Nasi gorengnya enak banget! Porsinya pas dan rasanya konsisten setiap kali pesan. 
                  Recommended sekali!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <p className="font-bold text-gray-900">Budi Santoso</p>
                    <p className="text-sm text-gray-600">Cikijing</p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Pelayanannya ramah dan cepat. Sering pesan untuk acara keluarga, 
                  selalu puas dengan hasilnya."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <p className="font-bold text-gray-900">Siti Nurhaliza</p>
                    <p className="text-sm text-gray-600">Majalengka</p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Harganya terjangkau tapi rasanya tidak murahan. 
                  Es teh manisnya pas banget untuk cuaca panas!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <p className="font-bold text-gray-900">Ahmad Fauzi</p>
                    <p className="text-sm text-gray-600">Sindangpanji</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <Card className="p-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Siap Mencoba Kelezatan Kami?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Hubungi kami sekarang untuk pesanan atau informasi lebih lanjut tentang lokasi kami hari ini!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="tel:085285703497">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  <Phone className="w-5 h-5 mr-2" />
                  0852-8570-3497
                </Button>
              </Link>
              <Link href="/">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  Lihat Menu Kami
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}