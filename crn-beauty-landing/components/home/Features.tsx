import React from 'react';
import { Scan, ShieldCheck, Zap, Sparkles, Database, Smartphone } from 'lucide-react';

export const Features = () => {
    const features = [
        {
            icon: Scan,
            title: "Anlık AI Taraması",
            desc: "Ürünün fotoğrafını çekin veya barkodunu okutun. Saniyeler içinde analiz raporu alın."
        },
        {
            icon: ShieldCheck,
            title: "%100 Güvenlik",
            desc: "İçerikleri bilimsel veri tabanımızla karşılaştırıyoruz. Zararlı kimyasallara geçit yok."
        },
        {
            icon: Database,
            title: "Geniş Veri Tabanı",
            desc: "500.000+ kozmetik ürün ve 12.000+ içerik maddesi hakkında detaylı bilgi."
        },
        {
            icon: Sparkles,
            title: "Kişiselleştirilmiş Öneri",
            desc: "Cilt tipinize ve alerjilerinize göre size en uygun alternatifleri sunuyoruz."
        },
        {
            icon: Smartphone,
            title: "Mobil Öncelikli",
            desc: "İster iOS ister Android, her cihazda kusursuz deneyim ve kolay kullanım."
        },
        {
            icon: Zap,
            title: "Hızlı Sonuç",
            desc: "Karmaşık içerik listelerini okumakla uğraşmayın. Biz sizin için özetliyoruz."
        }
    ];

    return (
        <section id="features" className="py-24 bg-pink-50/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <span className="text-pink-500 font-bold uppercase tracking-wider text-sm">Neden Biz?</span>
                    <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Güzelliğin Bilimsel Hali</h2>
                    <p className="text-gray-500 text-lg">
                        Sadece bir "uygulama" değil, cildinizin kişisel asistanı.
                        Teknolojiyi güzellik rutininize entegre edin.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feat, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-pink-100 group">
                            <div className="h-14 w-14 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500 mb-6 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                                <feat.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feat.title}</h3>
                            <p className="text-gray-500 leading-relaxed">
                                {feat.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
