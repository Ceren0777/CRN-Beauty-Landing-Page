export default function PrivacyPage() {
    return (
        <main className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg border border-pink-50">
                <h1 className="text-4xl font-bold text-gray-900 mb-2 font-display">Gizlilik Politikası ve KVKK Aydınlatma Metni</h1>
                <p className="text-sm text-gray-500 mb-10">Son Güncelleme: 25.12.2025</p>

                <div className="prose prose-lg prose-pink text-gray-600 space-y-6">
                    <p className="lead font-medium text-gray-800">
                        CRN Beauty ("Şirket") olarak, web sitemizi ziyaret eden kullanıcılarımızın kişisel verilerinin korunmasına büyük önem veriyoruz.
                        Bu Aydınlatma Metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında veri sorumlusu sıfatıyla tarafımızca hazırlanmıştır.
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Hangi Verileri Topluyoruz?</h3>
                    <p>Hizmetlerimizi sunabilmek amacıyla aşağıdaki veri kategorilerini işlemekteyiz:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Kimlik Bilgileri:</strong> Ad, soyad.</li>
                        <li><strong>İletişim Bilgileri:</strong> E-posta adresi, telefon numarası (opsiyonel).</li>
                        <li><strong>İşlem Güvenliği Bilgileri:</strong> IP adresi, internet sitesi giriş-çıkış bilgileri.</li>
                        <li><strong>Biyometrik Veri (Özel Nitelikli):</strong> Cilt analizi hizmetini kullanmanız durumunda yüklediğiniz fotoğraflar, anlık olarak analiz edilip silinir ve asla kalıcı olarak saklanmaz.</li>
                    </ul>

                    <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Verilerin İşlenme Amacı</h3>
                    <p>Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Üyelik işlemlerinin gerçekleştirilmesi ve hesabınızın yönetilmesi.</li>
                        <li>Size özel ürün ve cilt bakım rutini önerilerinin oluşturulması (AI teknolojileri kullanılarak).</li>
                        <li>Yasal yükümlülüklerin yerine getirilmesi.</li>
                        <li>İletişim faaliyetlerinin yürütülmesi ve taleplerinizin karşılanması.</li>
                    </ul>

                    <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Verilerin Aktarımı</h3>
                    <p>
                        Kişisel verileriniz, yasal zorunluluklar haricinde açık rızanız olmaksızın üçüncü kişilere aktarılmaz.
                        AI analiz süreçleri, güvenli sunucularımızda anlık olarak gerçekleşir ve verileriniz model eğitimi için kullanılmaz.
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Veri Güvenliği</h3>
                    <p>
                        Verilerinizin güvenliğini sağlamak amacıyla SSL şifreleme, güvenlik duvarları ve erişim kontrolleri gibi teknik ve idari tedbirler almaktayız.
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Haklarınız</h3>
                    <p>KVKK'nın 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme.</li>
                        <li>İşlenmişse buna ilişkin bilgi talep etme.</li>
                        <li>Verilerin düzeltilmesini veya silinmesini isteme.</li>
                        <li>Hukuka aykırı işleme nedeniyle zarara uğramanız halinde tazminat talep etme.</li>
                    </ul>

                    <div className="bg-pink-50 p-6 rounded-xl border border-pink-100 mt-10">
                        <p className="font-bold text-pink-800 mb-2">İletişim</p>
                        <p className="text-pink-700 m-0">
                            Haklarınızı kullanmak veya sorularınız için bizimle <a href="mailto:privacy@crnbeauty.com" className="underline">privacy@crnbeauty.com</a> adresinden iletişime geçebilirsiniz.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
