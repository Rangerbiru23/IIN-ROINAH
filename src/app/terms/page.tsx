'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, FileText, AlertCircle, CheckCircle, Scale, Clock } from 'lucide-react'
import Link from 'next/link'

export default function TermsAndConditions() {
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
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Syarat dan Ketentuan
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Syarat dan Ketentuan Layanan untuk <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent font-bold">IIN ROINAH</span> - 
              Penyediaan Makanan dan Minuman Keliling
            </p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed mb-6">
                  Syarat dan Ketentuan ini mengatur penggunaan layanan yang disediakan oleh 
                  <strong> IIN ROINAH</strong> dalam penyediaan makanan dan minuman keliling. 
                  Dengan menggunakan layanan kami, Anda menyetujui syarat dan ketentuan ini.
                </p>

                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8">
                  <p className="text-blue-800">
                    <strong>Terakhir Diperbarui:</strong> 1 Januari 2024
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms Sections */}
          <div className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Penerimaan Syarat dan Ketentuan</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Dengan mengakses atau menggunakan layanan <strong>IIN ROINAH</strong>, Anda:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Menyetujui untuk terikat oleh Syarat dan Ketentuan ini</li>
                        <li>Menyatakan bahwa Anda berusia minimal 18 tahun atau memiliki izin orang tua</li>
                        <li>Menyetujui untuk mematuhi semua hukum dan peraturan yang berlaku</li>
                        <li>Memahami bahwa pelanggaran dapat mengakibatkan penghentian layanan</li>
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
                    <Scale className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Layanan yang Disediakan</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        <strong>IIN ROINAH</strong> menyediakan layanan:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Penyediaan makanan dan minuman keliling</li>
                        <li>Pesanan melalui telepon atau langsung di lokasi</li>
                        <li>Pengantaran ke lokasi pelanggan (jika tersedia)</li>
                        <li>Konsultasi menu dan harga</li>
                        <li>Layanan pelanggan untuk pertanyaan dan keluhan</li>
                      </ul>
                      <p>
                        Kami berhak mengubah atau menghentikan layanan kapan saja dengan pemberitahuan sebelumnya.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Kewajiban Pelanggan</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Sebagai pelanggan, Anda setuju untuk:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Memberikan informasi yang akurat dan lengkap</li>
                        <li>Memesan dengan cara yang sopan dan menghormati</li>
                        <li>Melakukan pembayaran sesuai dengan harga yang disepakati</li>
                        <li>Memberitahukan alergi atau pantangan makanan</li>
                        <li>Tidak melakukan tindakan yang merugikan bisnis kami</li>
                        <li>Mematuhi jam operasional yang telah ditentukan</li>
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
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Pemesanan dan Pembayaran</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Ketentuan pemesanan dan pembayaran:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li><strong>Pemesanan:</strong> Dapat dilakukan melalui telepon atau langsung di lokasi</li>
                        <li><strong>Konfirmasi:</strong> Pesanan akan dikonfirmasi sebelum diproses</li>
                        <li><strong>Pembayaran:</strong> Tunai atau metode yang disepakati bersama</li>
                        <li><strong>Harga:</strong> Harga dapat berubah sesuai dengan bahan baku</li>
                        <li><strong>Pembatalan:</strong> Harap memberitahukan pembatalan minimal 30 menit sebelumnya</li>
                        <li><strong>Pengantaran:</strong> Biaya pengantaran dapat berlaku untuk jarak tertentu</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Kualitas Makanan dan Keamanan</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    <strong>IIN ROINAH</strong> berkomitmen untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Menggunakan bahan-bahan segar dan berkualitas</li>
                    <li>Mematuhi standar kebersihan dan keamanan pangan</li>
                    <li>Menyajikan makanan dalam kondisi terbaik</li>
                    <li>Memberikan informasi tentang komposisi makanan jika diminta</li>
                  </ul>
                  <p>
                    Pelanggan dengan alergi makanan diminta untuk memberitahukan sebelum pemesanan.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Kebijakan Pengembalian</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Kebijakan pengembalian dan penggantian:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Kesalahan Pesanan:</strong> Akan diganti dengan menu yang benar</li>
                    <li><strong>Kualitas Buruk:</strong> Akan diganti atau uang dikembalikan</li>
                    <li><strong>Perubahan Pikiran:</strong> Tidak dapat dikembalikan setelah pesanan dibuat</li>
                    <li><strong>Keluhan:</strong> Harap disampaikan dalam waktu 1 jam setelah penerimaan</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Hak Kekayaan Intelektual</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Semua konten, termasuk namun tidak terbatas pada:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Nama "IIN ROINAH" dan logo</li>
                    <li>Resep dan formula makanan</li>
                    <li>Menu dan deskripsi produk</li>
                    <li>Foto dan materi promosi</li>
                    <li>Website dan konten digital</li>
                  </ul>
                  <p>
                    Merupakan hak kekayaan intelektual dari <strong>IIN ROINAH</strong> dan dilindungi oleh hukum yang berlaku.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Batasan Tanggung Jawab</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    <strong>IIN ROINAH</strong> tidak bertanggung jawab atas:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Kerugian tidak langsung atau konsekuensial</li>
                    <li>Alergi atau reaksi makanan yang tidak diberitahukan sebelumnya</li>
                    <li>Keterlambatan pengantaran karena faktor di luar kendali kami</li>
                    <li>Kerusakan properti selama proses pengantaran</li>
                    <li>Kehilangan pesanan setelah serah terima</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Privasi Data</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Kami menghormati privasi Anda dan akan:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Mengumpulkan hanya informasi yang diperlukan untuk layanan</li>
                    <li>Melindungi data pribadi Anda dengan baik</li>
                    <li>Tidak membagikan informasi dengan pihak ketiga tanpa persetujuan</li>
                    <li>Mengikuti Kebijakan Privasi yang berlaku</li>
                  </ul>
                  <p>
                    Informasi lebih lengkap dapat ditemukan di halaman Kebijakan Privasi kami.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Perubahan Syarat dan Ketentuan</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    <strong>IIN ROINAH</strong> berhak untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Memperbarui Syarat dan Ketentuan ini kapan saja</li>
                    <li>Memberitahukan perubahan melalui website atau langsung</li>
                    <li>Menerapkan perubahan segera setelah pemberitahuan</li>
                  </ul>
                  <p>
                    Penggunaan terus menerus layanan setelah perubahan berarti Anda menerima syarat yang diperbarui.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Penyelesaian Sengketa</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Jika terjadi sengketa:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Upayakan penyelesaian secara musyawarah terlebih dahulu</li>
                    <li>Hubungi kami melalui nomor telepon yang tersedia</li>
                    <li>Jika tidak dapat diselesaikan, dapat dilakukan mediasi</li>
                    <li>Sebagai upaya terakhir, sengketa akan diselesaikan melalui pengadilan lokal</li>
                  </ul>
                  <p>
                    Hukum yang berlaku adalah hukum Republik Indonesia.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Kontak dan Informasi</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Untuk pertanyaan tentang Syarat dan Ketentuan ini, hubungi:
                  </p>
                  <div className="bg-orange-50 p-6 rounded-lg">
                    <div className="space-y-3">
                      <div>
                        <strong>Nama Usaha:</strong> IIN ROINAH
                      </div>
                      <div>
                        <strong>Jenis Usaha:</strong> Penyediaan Makanan dan Minuman Keliling
                      </div>
                      <div>
                        <strong>Telepon:</strong> 0852-8570-3497
                      </div>
                      <div>
                        <strong>Alamat:</strong><br />
                        BLOK CIJAUH RT:01 RW:06<br />
                        DESA SINDANGPANJI KEC:CIKIJING<br />
                        KAB:MAJALENGKA, Provinsi Jawa Barat
                      </div>
                      <div>
                        <strong>Jam Operasional:</strong> Setiap Hari, 08:00 - 21:00 WIB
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