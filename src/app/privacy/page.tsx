'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicy() {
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Kebijakan Privasi
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kebijakan Privasi untuk <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent font-bold">IIN ROINAH</span> - 
              Penyediaan Makanan dan Minuman Keliling
            </p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed mb-6">
                  Kebijakan Privasi ini menjelaskan bagaimana <strong>IIN ROINAH</strong> mengumpulkan, 
                  menggunakan, dan melindungi informasi pribadi Anda ketika menggunakan layanan makanan 
                  dan minuman keliling kami.
                </p>

                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8">
                  <p className="text-blue-800">
                    <strong>Terakhir Diperbarui:</strong> 1 Januari 2024
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Sections */}
          <div className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Informasi yang Kami Kumpulkan</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Kami dapat mengumpulkan informasi berikut:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li><strong>Informasi Kontak:</strong> Nama, nomor telepon, alamat email</li>
                        <li><strong>Informasi Pesanan:</strong> Menu yang dipesan, jumlah, waktu pesanan</li>
                        <li><strong>Informasi Lokasi:</strong> Alamat pengiriman atau lokasi layanan</li>
                        <li><strong>Informasi Pembayaran:</strong> Metode pembayaran yang digunakan</li>
                        <li><strong>Informasi Penggunaan:</strong> Bagaimana Anda berinteraksi dengan layanan kami</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Database className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Bagaimana Kami Menggunakan Informasi</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Kami menggunakan informasi yang dikumpulkan untuk:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Memproses dan menyelesaikan pesanan Anda</li>
                        <li>Menyediakan layanan pelanggan yang lebih baik</li>
                        <li>Mengkomunikasikan informasi tentang pesanan Anda</li>
                        <li>Meningkatkan produk dan layanan kami</li>
                        <li>Mengirimkan promosi dan penawaran khusus (dengan persetujuan Anda)</li>
                        <li>Memastikan keamanan dan kepatuhan terhadap hukum yang berlaku</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Keamanan Data</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        <strong>IIN ROINAH</strong> berkomitmen untuk melindungi informasi pribadi Anda dengan:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Enkripsi data sensitif</li>
                        <li>Akses terbatas ke informasi pribadi</li>
                        <li>Prosedur keamanan fisik dan digital</li>
                        <li>Pelatihan rutin staf tentang keamanan data</li>
                        <li>Pembaruan sistem keamanan secara berkala</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <UserCheck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Hak Anda Sebagai Pengguna</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Sebagai pengguna layanan <strong>IIN ROINAH</strong>, Anda memiliki hak untuk:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Mengakses informasi pribadi yang kami simpan tentang Anda</li>
                        <li>Memperbarui atau mengoreksi informasi yang tidak akurat</li>
                        <li>Menghapus informasi pribadi Anda (dengan batasan tertentu)</li>
                        <li>Menolak pemasaran langsung dari kami</li>
                        <li>Meminta salinan data pribadi Anda</li>
                        <li>Mengajukan keluhan tentang penanganan data Anda</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Berbagi Informasi dengan Pihak Ketiga</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Kami tidak menjual, menyewakan, atau membagikan informasi pribadi Anda dengan pihak ketiga 
                    untuk tujuan pemasaran tanpa persetujuan Anda. Kami hanya akan membagikan informasi dalam 
                    keadaan berikut:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Dengan penyedia layanan pembayaran yang tepercaya</li>
                    <li>Untuk mematuhi hukum atau perintah pengadilan</li>
                    <li>Untuk melindungi hak, properti, atau keselamatan kami atau orang lain</li>
                    <li>Dengan afiliasi perusahaan kami untuk tujuan operasional</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Cookies dan Teknologi Pelacakan</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Website <strong>IIN ROINAH</strong> dapat menggunakan cookies dan teknologi serupa untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Mengingat preferensi Anda</li>
                    <li>Menganalisis traffic website</li>
                    <li>Mempersonalisasi pengalaman pengguna</li>
                    <li>Menyediakan fitur media sosial</li>
                  </ul>
                  <p>
                    Anda dapat mengatur browser untuk menolak cookies, namun ini dapat mempengaruhi 
                    fungsionalitas website.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Perubahan Kebijakan Privasi</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    <strong>IIN ROINAH</strong> dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. 
                    Perubahan akan diumumkan melalui:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Pemberitahuan di website kami</li>
                    <li>Email kepada pengguna terdaftar</li>
                    <li>Pemberitahuan langsung saat Anda menggunakan layanan kami</li>
                  </ul>
                  <p>
                    Penggunaan terus menerus layanan kami setelah perubahan berarti Anda menerima 
                    kebijakan yang diperbarui.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Hubungi Kami</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau bagaimana 
                    <strong>IIN ROINAH</strong> menangani informasi pribadi Anda, silakan hubungi:
                  </p>
                  <div className="bg-orange-50 p-6 rounded-lg">
                    <div className="space-y-3">
                      <div>
                        <strong>Nama:</strong> IIN ROINAH
                      </div>
                      <div>
                        <strong>Telepon:</strong> 0852-8570-3497
                      </div>
                      <div>
                        <strong>Alamat:</strong><br />
                        BLOK CIJAUH RT:01 RW:06<br />
                        DESA SINDANGPANJI KEC:CIKIJING<br />
                        KAB:MAJALENGKA, Jawa Barat
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Footer CTA */}
          <div className="mt-12 text-center">
            <Link href="/">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}