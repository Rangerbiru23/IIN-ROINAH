'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Phone, MapPin, Clock, Mail, Send, Facebook, Instagram, MessageCircle } from 'lucide-react'
import Link from 'next/link'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', phone: '', message: '' })
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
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
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Phone className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Hubungi Kami
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami siap melayani kebutuhan kuliner Anda. Hubungi <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent font-bold">IIN ROINAH</span> 
              untuk pemesanan atau informasi lebih lanjut.
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Telepon</h3>
              <p className="text-gray-600 mb-4">Hubungi kami untuk pemesanan cepat</p>
              <a href="tel:085285703497" className="text-orange-600 font-bold text-lg hover:text-orange-700 transition-colors">
                0852-8570-3497
              </a>
              <p className="text-sm text-gray-500 mt-2">WhatsApp & SMS Available</p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Lokasi</h3>
              <p className="text-gray-600 mb-4">Temui kami di lokasi berikut:</p>
              <div className="text-gray-900 font-medium text-sm">
                <p>BLOK CIJAUH RT:01 RW:06</p>
                <p>DESA SINDANGPANJI</p>
                <p>KEC:CIKIJING, KAB:MAJALENGKA</p>
                <p className="text-blue-600 mt-2">Provinsi Jawa Barat</p>
              </div>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Jam Operasional</h3>
              <p className="text-gray-600 mb-4">Kami siap melayani Anda:</p>
              <div className="text-gray-900 font-medium">
                <p>Senin - Minggu</p>
                <p className="text-2xl text-orange-600">08:00 - 21:00</p>
                <p className="text-sm text-gray-500 mt-2">WIB (Waktu Indonesia Barat)</p>
              </div>
            </Card>
          </div>

          {/* Contact Form and Map Section */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Kirim Pesan</h2>
              <p className="text-gray-600 mb-8">
                Isi formulir di bawah ini untuk mengirimkan pesan atau pertanyaan kepada kami. 
                Kami akan merespons secepat mungkin.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    placeholder="Masukkan nama lengkap Anda"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Nomor Telepon *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    placeholder="08xx-xxxx-xxxx"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Pesan *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors resize-none"
                    placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                  ></textarea>
                </div>
                
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Kirim Pesan
                </Button>
              </form>
            </Card>

            {/* Additional Info */}
            <div className="space-y-8">
              {/* Quick Contact */}
              <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Cepat Terhubung</h3>
                <div className="space-y-4">
                  <a 
                    href="tel:085285703497" 
                    className="flex items-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Telepon Langsung</p>
                      <p className="text-gray-600">0852-8570-3497</p>
                    </div>
                  </a>
                  
                  <a 
                    href="https://wa.me/6285285703497" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">WhatsApp</p>
                      <p className="text-gray-600">Klik untuk chat</p>
                    </div>
                  </a>
                </div>
              </Card>

              {/* Social Media */}
              <Card className="p-8 bg-gradient-to-br from-orange-50 to-red-50">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Ikuti Kami</h3>
                <p className="text-gray-600 mb-6">
                  Dapatkan update terbaru tentang menu dan promosi dari <strong>IIN ROINAH</strong>
                </p>
                <div className="flex space-x-4">
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                  >
                    <Facebook className="w-6 h-6 text-white" />
                  </a>
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center hover:from-purple-700 hover:to-pink-700 transition-colors"
                  >
                    <Instagram className="w-6 h-6 text-white" />
                  </a>
                </div>
              </Card>

              {/* Order Info */}
              <Card className="p-8 bg-gradient-to-br from-green-50 to-teal-50">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Info Pemesanan</h3>
                <div className="space-y-3 text-gray-600">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p>Pemesanan minimal 1 jam sebelumnya untuk pesanan besar</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p>Pengantaran gratis untuk radius 5 km dari lokasi kami</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p>Pembayaran dapat dilakukan tunai atau transfer</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p>Special price untuk pesanan acara dan kantor</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="text-xl text-gray-600">
                Jawaban untuk pertanyaan umum tentang layanan <strong>IIN ROINAH</strong>
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6">
                <h3 className="font-bold text-gray-900 mb-3">Apakah melayani pengantaran?</h3>
                <p className="text-gray-600">
                  Ya, kami melayani pengantaran untuk radius tertentu. Silakan hubungi kami untuk informasi 
                  lebih lanjut tentang biaya dan jangkauan pengantaran.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-bold text-gray-900 mb-3">Bagaimana cara pesan?</h3>
                <p className="text-gray-600">
                  Anda dapat memesan melalui telepon di 0852-8570-3497, WhatsApp, atau langsung datang 
                  ke lokasi kami.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-bold text-gray-900 mb-3">Apakah ada menu khusus?</h3>
                <p className="text-gray-600">
                  Kami dapat menyesuaikan menu untuk acara khusus atau diet tertentu. 
                  Silakan diskusikan kebutuhan Anda dengan kami.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-bold text-gray-900 mb-3">Kapan lokasi berubah?</h3>
                <p className="text-gray-600">
                  Lokasi kami dapat berubah setiap hari. Hubungi kami untuk mengetahui lokasi 
                  terbaru hari ini.
                </p>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <Card className="mt-16 p-12 bg-gradient-to-r from-orange-600 to-red-600 text-white text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Siap Menikmati Kuliner Terbaik?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Jangan ragu untuk menghubungi kami. Kami siap menyajikan hidangan lezat 
              langsung ke lokasi Anda!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:085285703497">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                  <Phone className="w-5 h-5 mr-2" />
                  Pesan Sekarang
                </Button>
              </a>
              <Link href="/">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
                  Lihat Menu
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}