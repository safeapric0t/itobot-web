
Şu anda fotoğraflar internetteki yer tutucu (placeholder) servislerinden (pravatar.cc, unsplash.com) çekiliyor. Kendi fotoğraflarınızı eklemek için şu adımları izlemelisiniz:
1. Fotoğrafları Yükleme
Sol taraftaki dosya gezginini (file explorer) kullanarak projenizin kök dizinine (root) bir public klasörü açın ve içine images adında bir klasör daha oluşturun. Fotoğraflarınızı buraya sürükleyip bırakın.
Örneğin:
public/images/mentor1.jpg
public/images/yazilim1.jpg
public/images/robot.png
2. Kodda Yolu Güncelleme
Fotoğrafları yükledikten sonra, ilgili bileşendeki (örneğin TeamGrid.tsx) image yollarını şu şekilde değiştirmeniz yeterlidir:
code
Tsx
// Örnek: TeamGrid.tsx içindeki teamCategories dizisi
{ 
  name: "Ahmet Yılmaz", 
  role: "Lead Mentor", 
  image: "/images/mentor1.jpg" // Başına / koyarak public klasörünü hedefliyoruz
}
Önemli İpuçları:
Dosya İsimleri: Türkçe karakter veya boşluk kullanmamaya özen gösterin (Örn: ahmet_yilmaz.jpg yerine ahmet-yilmaz.jpg).
Boyutlandırma: Fotoğrafların çok büyük olmamasına (web için optimize edilmiş olmasına) dikkat edin, aksi takdirde site yavaş açılabilir.
Uzantılar: Dosya uzantılarının kodla birebir aynı olduğundan emin olun (.jpg ile .JPG farklı algılanabilir).
