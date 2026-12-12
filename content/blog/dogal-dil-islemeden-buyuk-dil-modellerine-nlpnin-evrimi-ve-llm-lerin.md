---
title: "Doğal Dil İşlemeden Büyük Dil Modellerine: NLP’nin Evrimi ve LLM’lerin Ortaya Çıkışı"
summary: "Özet Doğal Dil İşleme (Natural Language Processing — NLP), bilgisayarların insan dilini anlaması, yorumlaması ve üretmesini sağlayan yapay zekâ alt disiplinlerinden biridir. Dilin karmaşık yapısı ve bağlama duyarlılığı,…"
publishedAt: "2025-08-25"
author: "Muhammed ŞEN"
icon: "network"
topic: "ai"
tags: ["nlp", "transformer-model", "llm"]
---

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/dogal-dil-islemeden-buyuk-dil-modellerine-nlpnin-evrimi-ve-llm-lerin-01.webp)

**Özet**

Doğal Dil İşleme (Natural Language Processing — NLP), bilgisayarların insan dilini anlaması, yorumlaması ve üretmesini sağlayan yapay zekâ alt disiplinlerinden biridir. Dilin karmaşık yapısı ve bağlama duyarlılığı, bilgisayarların dil verilerini doğrudan işleyememesine yol açmakta; bu nedenle veri ön işleme, özellik çıkarımı ve modelleme teknikleri büyük önem taşımaktadır. Geleneksel NLP yöntemleri (Word2Vec, LSTM, GRU vb.), belirli görevlerde başarı sağlasa da uzun metinlerde bağlamı kaybetme sorunuyla karşılaşmıştır. 2017’de tanıtılan Transformer mimarisi, self-attention mekanizması sayesinde bu sınırlılıkları aşmış ve hem metin anlama hem de metin üretiminde güçlü sonuçlar vermiştir. Transformer tabanlı BERT (encoder-only), GPT (decoder-only) ve T5 (encoder–decoder) gibi modeller, farklı görevler için özel çözümler sunarken, Büyük Dil Modelleri (LLM — Large Language Models) bu yapıları daha da ölçeklendirerek tek bir çatı altında birleştirmiştir. LLM’ler, devasa veri kümeleriyle ön eğitim alarak bağlama duyarlı özel vektör temsilleri üretir; bu sayede yalnızca anlama değil aynı zamanda yaratıcı metin üretme konusunda da üstün performans gösterir. Sonuç olarak, LLM’ler yalnızca NLP’nin doğal bir uzantısı değil, aynı zamanda bu disiplinin evrimsel doruk noktası olarak görülmektedir.

**Anahtar Kelimeler:** Doğal Dil İşleme (NLP), Büyük Dil Modelleri (LLM), Transformer

### 1. Giriş

Doğal Dil İşleme (Natural Language Processing — NLP), bilgisayarların insan dilini anlaması, yorumlaması ve üretmesi üzerine odaklanan yapay zekâ disiplinlerinden biridir. İnsan dili yapısal açıdan karmaşık, bağlama duyarlı ve çok katmanlıdır. Bu nedenle dilin bilgisayarlar tarafından işlenebilmesi, yalnızca sözcükleri değil; onların anlamlarını, bağlamlarını ve kullanım biçimlerini de dikkate alan yöntemler gerektirir. NLP, bu zorlukları aşmayı hedefleyen teknikler bütünü olarak tanımlanabilir.

Genel yapay zekâ (Artificial Intelligence — AI) çerçevesinde yer alan NLP, insan ile makine arasındaki iletişimi daha doğal ve sezgisel hâle getirir. Bu sayede kullanıcıların bilgisayarla etkileşimi yalnızca komut satırları veya butonlarla sınırlı kalmaz, günlük hayatta kullandığımız doğal dil aracılığıyla da gerçekleşebilir.

NLP’nin pratik hayattaki kullanım alanları oldukça geniştir:

- **Akıllı Asistanlar:** Amazon Alexa, Apple Siri veya Google Assistant, kullanıcıların sesli komutlarını anlayarak yanıt verir.
- **Arama Motorları:** Google, arama sonuçlarını kullanıcı niyetine göre optimize etmek için NLP tekniklerini kullanır.
- **Sosyal Medya Analizi:** Platformlarda nefret söylemi, şiddet veya terör propagandası gibi içeriklerin tespit edilmesinde NLP etkin rol oynar.
- **Ticari Uygulamalar:** Müşteri hizmetlerinde chatbot sistemleri, bankacılıkta sahtecilik tespiti veya e-ticarette öneri sistemleri NLP’nin önemli uygulama alanlarıdır.

Bu geniş kullanım yelpazesi, NLP’nin yalnızca akademik bir araştırma alanı değil, aynı zamanda günlük hayatı doğrudan etkileyen teknolojilerin temeli olduğunu göstermektedir.

NLP’nin işlevlerini daha somut hale getirmek için başlıca uygulama alanları şu şekilde özetlenebilir:

- **Toksisite Sınıflandırma:** Metinlerde nefret söylemi, tehdit veya hakaret içeren ifadelerin algılanması.
- **Makine Çevirisi:** Google Çeviri gibi sistemlerde farklı diller arasındaki otomatik çeviri işlemleri.
- **Spam Tespiti:** E-posta veya mesajlarda istenmeyen içeriklerin otomatik filtrelenmesi.
- **Dil Bilgisi Düzeltme:** Yazım ve dil bilgisi hatalarının otomatik olarak düzeltilmesi.
- **Konu Modelleme:** Metin madenciliği yöntemleriyle büyük metin koleksiyonlarında öne çıkan konuların ve temaların belirlenmesi.
- **Metin Üretimi:** Doğal dil üretimi kapsamında yeni ve bağlama uygun metinlerin oluşturulması. İlk dönemlerde Markov zincirleri kullanılırken, daha sonra LSTM (Long Short-Term Memory), BERT, GPT-2 ve LaMDA gibi gelişmiş modeller bu alanda önemli başarılar sağlamıştır.
- **Bilgi Getirme (Information Retrieval):** Bir sorguya karşılık, milyonlarca belge arasından en alakalı olanlarının sunulması. Buradaki amaç doğrudan cevabı vermek değil, en uygun bilgiyi bulup kullanıcıya ulaştırmaktır.

NLP’nin daha iyi anlaşılması için işlevleri iki ana kategori altında değerlendirilebilir:

- **Doğal Dil Anlama (Natural Language Understanding — NLU):** Makinenin, insan dilindeki sözcükleri ve cümleleri yalnızca yüzeysel biçimde değil, anlam ve bağlam düzeyinde yorumlamasıdır. Örneğin, “Bugün hava çok sıcak” cümlesini yalnızca kelimeler olarak değil, bir durum bildirimi olarak algılamak NLU kapsamındadır.
- **Doğal Dil Üretimi (Natural Language Generation — NLG):** Makinenin, dil bilgisi kurallarına uygun, akıcı ve bağlama duyarlı yeni cümleler üretmesidir. Örneğin, bir özet çıkarma sistemi veya sohbet robotu tarafından verilen yanıtlar NLG sürecinin ürünüdür.

Sonuç olarak NLP, yalnızca dil verilerinin işlenmesiyle sınırlı olmayan, insan-makine etkileşimini dönüştüren temel bir yapay zekâ alanıdır. Hem teorik açıdan dilin yapısal özelliklerini modellemekte hem de pratik açıdan günlük hayatta kullandığımız birçok teknolojinin merkezinde yer almaktadır. Bu nedenle, LLM’lerin (Large Language Models — Büyük Dil Modelleri) ortaya çıkışını anlayabilmek için öncelikle NLP’nin tanımı, amaçları ve işlevleri üzerinde durmak gerekmektedir.

**1.1. NLP Nasıl Çalışır?**

NLP’nin çalışma mantığı, dilin temel bileşenleri olan harfler, kelimeler, cümleler ve paragraflar arasındaki ilişkilerin bilgisayar tarafından işlenmesine dayanır. İnsan dili doğrudan bilgisayarın anlayabileceği bir formatta değildir; bu nedenle dil verilerinin belirli adımlardan geçirilmesi gerekir. Bu süreç genel olarak şu aşamalardan oluşur:

### 1.1.1. Veri Ön İşleme

Veri ön işleme, ham metinlerin makinenin anlayabileceği hale dönüştürülmesidir. Bu aşama, doğru ve etkili bir model kurabilmek için kritik öneme sahiptir. Başlıca yöntemler şunlardır:

- **Tokenization (Parçalama):** Metnin kelime, alt kelime veya cümle parçalarına ayrılmasıdır. Örneğin *“Bugün hava çok güzel”* → [“Bugün”, “hava”, “çok”, “güzel”].
- **Stop Word Removal (Durak Kelime Çıkarma):** “ve”, “ama”, “ile” gibi sık geçen fakat anlam taşımayan kelimelerin temizlenmesidir. Bu sayede model gereksiz gürültüden arındırılır.
- **Stemming:** Kelimeleri köklerine indirgeme yöntemidir. Örn: *“koşuyor” → “koş”*. Bu yöntem kelimenin dil bilgisi kurallarını dikkate almaz.
- **Lemmatization:** Stemming’den farklı olarak kelimenin sözlük anlamına uygun kökünü bulur. Örn: *“children” → “child”*. Daha doğru sonuçlar üretir.
- **Sentence Segmentation:** Uzun bir metni cümlelere ayırma işlemidir. Örn: *“Bugün hava güzel. Yarın yağmur bekleniyor.”* → [Cümle 1, Cümle 2].
- **Lowercasing & Normalization:** Tüm kelimelerin küçük harfe dönüştürülmesi, noktalama işaretlerinin temizlenmesi ve yazım standartlaştırması.

### 1.1.2. Özellik Çıkarımı

Bilgisayarların metinleri anlayabilmesi için kelimelerin sayısal temsillere dönüştürülmesi gerekir. Bu aşama, metinlerin matematiksel vektörler haline getirilmesi sürecidir.

- **Bag of Words (BoW):** Kelimeleri sıklıklarına göre temsil eden basit yöntem. Örn: *“kedi uyuyor”* ve *“köpek uyuyor”* → [“kedi”:1, “köpek”:1, “uyuyor”:2].
- **TF-IDF (Term Frequency — Inverse Document Frequency):** Kelimelerin önemini hem cümle içinde hem de tüm belgeler arasında ölçer. Sık kullanılan ama ayırt edici olmayan kelimelerin etkisini azaltır.
- **Word Embeddings:** Kelimeleri yüksek boyutlu vektörlerde temsil eden yöntemlerdir.
- **Word2Vec:** Kelimeleri bağlama göre vektörlere dönüştürür. “kral — erkek + kadın ≈ kraliçe” gibi ilişkiler kurabilir.
- **GloVe (Global Vectors):** Kelime ilişkilerini daha geniş bağlamda öğrenir.
- **FastText:** Alt-kelimelerden (subword) özellikler çıkararak yeni kelimelere de anlam verebilir.

### 1.1.3. Modelleme

Özellikleri çıkarılmış veriler, öğrenme algoritmalarına verilerek anlamlı çıktılar üretilir. Bu noktada kullanılan yöntemler:

- **Makine Öğrenmesi Modelleri:** Naive Bayes, SVM (Support Vector Machines), Karar Ağaçları gibi geleneksel algoritmalar. Özellikle sınıflandırma ve duygu analizi gibi temel görevlerde kullanılır.
- **Derin Öğrenme Modelleri:** RNN, LSTM ve GRU gibi modeller metinlerdeki sıralı yapıyı işler. Daha gelişmiş aşamada Transformer tabanlı yapılar (BERT, GPT) kullanılarak bağlama duyarlı ve çok daha güçlü sonuçlar elde edilir.

### 1.1.4. Çıktı Üretimi

Son aşamada model, verilen göreve uygun çıktılar üretir:

- Bir metnin duygu etiketini (olumlu/olumsuz) belirlemek,
- Bir dilden diğerine çeviri yapmak,
- Bir soruya yanıt vermek,
- Yeni metinler üretmek.

Bu aşama, aslında daha sonra LLM’lerin (Large Language Models) güçlü hale getirdiği Doğal Dil Anlama (NLU) ve Doğal Dil Üretimi (NLG) süreçlerinin temeli olarak görülebilir.

### 2. NLP ve LLM Bağlantısı

NLP, Büyük Dil Modelleri’nin (LLM — Large Language Models) doğuşunun temelini oluşturur. Önceki bölümlerde belirtildiği gibi NLP, dilin bilgisayar tarafından işlenebilmesi için ön işleme, özellik çıkarımı ve modelleme yöntemlerini geliştirmiştir. Ancak NLP’nin geleneksel modelleri (örneğin Word2Vec, LSTM, GRU gibi yapılar) uzun metinlerde bağlamı kaybetme sorunuyla karşılaşmıştır. İşte bu noktada Transformer mimarisi devreye girmiş ve LLM’lerin yolunu açmıştır.

### 2.1. NLP’de Transformer ve BERT’in Katkısı

2017’de Vaswani ve arkadaşlarının tanıttığı Transformer mimarisi, “[Attention is All You Need](https://arxiv.org/abs/1706.03762)” makalesiyle literatüre girmiştir. Bu yaklaşım, self-attention (öz-dikkat) mekanizması sayesinde cümledeki her kelimenin diğer kelimelerle olan ilişkisini öğrenebilir hale gelmiştir.

- **BERT (Bidirectional Encoder Representations from Transformers):** Yalnızca **encoder** kısmını kullanır. Yani metinleri “anlamak” için çok güçlüdür (sınıflandırma, duygu analizi, soru-cevap sistemleri). Ancak kendi başına metin üretiminde sınırlıdır.
- **GPT Serisi (Generative Pre-trained Transformer):** Yalnızca decoder kısmını kullanır. Bu nedenle “metin üretme” konusunda çok başarılıdır. Soruya cevap verme, öykü yazma, kod üretme gibi görevlerde GPT modelleri öne çıkar.
- T5 (Text-to-Text Transfer Transformer) gibi modeller: Hem encoder hem de decoder yapısını kullanır. Bu sayede bir metni anlama ve başka bir metin üretme görevlerini birlikte gerçekleştirebilir (örneğin makine çevirisi veya özetleme).

Burada görüldüğü gibi, NLP’nin önceki modellerinde “tek görev — tek model” yaklaşımı hâkimken, Transformer tabanlı yapıların getirdiği encoder–decoder çeşitliliği LLM’lerin çok yönlü hale gelmesini sağlamıştır.

### 2.2. Encoder, Decoder ve Encoder–Decoder Yapıları

· **Encoder-Only Modeller (BERT, RoBERTa):**

o Amaç: Girdi metnini anlamak ve bağlam vektörlerini çıkarmak.

o Kullanım Alanı: Sınıflandırma, duygu analizi, bilgi çıkarımı.

o Örnek: “Bu ürün çok kaliteli.” → *Olumlu*

· **Decoder-Only Modeller (GPT serisi, LLaMA):**

o Amaç: Yeni metin üretmek, sorulara yanıt vermek.

o Kullanım Alanı: Metin üretimi, kod yazma, sohbet sistemleri.

o Örnek: “Yapay zekâ nedir?” → *“*Yapay zekâ, makinelerin insan benzeri düşünme yeteneğini taklit etmesidir.*”*

· **Encoder–Decoder Modeller (T5, BART, mBART):**

o Amaç: Girdi metnini anlayıp, ona uygun yeni bir metin üretmek.

o Kullanım Alanı: Makine çevirisi, özetleme, soru-cevap sistemleri.

o Örnek: “Translate: The weather is nice.” → *“*Hava güzel*.”*

Bu ayrım şunu gösterir:

- NLP’nin anlama (NLU) görevlerinde encoder yapıları kullanılmıştır.
- Üretme (NLG) görevlerinde decoder yapıları tercih edilmiştir.
- LLM’ler ise hem anlama hem üretme görevlerini bir arada yapabildiği için aslında bu mimarilerin en güçlü yönlerini birleştirmiştir.

### 2.3. LLM’lerin NLP’den Farkı ve Avantajı

BERT gibi encoder tabanlı NLP modelleri, cümlelerdeki kelimeleri bağlama göre temsil eden vektörler üretir. Ancak bu vektörler sınırlı görevler için özelleşmiştir ve metin üretiminde yeterli değildir. LLM’ler ise:

- Devasa veri kümeleriyle ön eğitim (pre-training) alır.
- Her kelime ve cümle için bağlama duyarlı özel vektör temsilleri oluşturur.
- Sadece kelime benzerliklerine değil, daha geniş bağlamsal ilişkiler üzerine çıkarımlar yapar.
- Hem NLU (anlama) hem NLG (üretme) görevlerini aynı anda üstlenebilir.

Bu nedenle LLM’ler, NLP’nin önceki sınırlı yapılarını aşarak, insan benzeri metin anlama ve üretme yeteneğine ulaşmıştır.

### 2.4. Özet ve Bağlantının Önemi

- NLP’nin sağladığı ön işleme teknikleri, embedding yöntemleri ve modelleme yaklaşımları, LLM’lerin temelini oluşturmuştur.
- Transformer mimarisi, bu süreci daha ölçeklenebilir, hızlı ve bağlam duyarlı hale getirmiştir.
- Encoder, Decoder ve Encoder–Decoder yapıları, farklı NLP görevlerine uygun çözümler sunarken, LLM’ler bunların hepsini tek bir modelde birleştirmiştir.

Dolayısıyla, LLM’ler yalnızca NLP’nin bir uzantısı değil, aynı zamanda onun doğal evriminin doruk noktasıdır. NLP’yi anlamadan LLM’leri anlamak mümkün değildir.

### 3. Sonuç

Bu yazıda, Doğal Dil İşleme (NLP) kavramı, temel işlevleri ve çalışma biçimi ele alınmış; ardından Büyük Dil Modelleri’nin (LLM) ortaya çıkışı ve NLP ile olan bağlantısı açıklanmıştır. NLP’nin kural tabanlı yaklaşımlardan başlayarak istatistiksel yöntemlere, oradan da derin öğrenme tabanlı modellere uzanan gelişim süreci, LLM’lerin oluşumuna zemin hazırlamıştır.

Özellikle Transformer mimarisiyle birlikte encoder, decoder ve encoder–decoder yapılarının gelişmesi, hem metin anlama hem de metin üretme görevlerinde önemli bir dönüm noktası olmuştur. BERT gibi encoder-only modeller anlama görevlerinde öne çıkarken, GPT gibi decoder-only modeller üretim yetenekleriyle dikkat çekmiş; T5 ve benzeri modeller ise her iki yaklaşımı birleştirmiştir. LLM’ler ise bu yapıları çok daha büyük veri kümeleri ve milyarlarca parametreyle ölçeklendirerek insan benzeri dil işleme kapasitesine ulaşmıştır.

Sonuç olarak, LLM’ler yalnızca NLP’nin bir uzantısı değil, aynı zamanda onun tarihsel ve teknik evriminde ulaşılan en gelişmiş aşamadır. NLP’nin temellerini anlamadan LLM’leri kavramak mümkün değildir. Bu nedenle LLM’lerin günümüzdeki başarısını doğru değerlendirmek için, NLP’nin geçirdiği evrimi ve Transformer tabanlı modellerin rolünü bilmek büyük önem taşımaktadır.

---
