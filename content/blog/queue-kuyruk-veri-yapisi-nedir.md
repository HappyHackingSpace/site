---
title: "Queue (Kuyruk) Veri Yapısı Nedir?"
summary: "Düşün ki markettesin ve kasada ödeme sırasındasın. Sen sıraya ilk girdin, senin önünde kimse yok. Kasaya ulaşan ilk kişi sen olacaksın, çünkü sırada ilk gelen ilk çıkar prensibi vardır. İşte Queue, yani “Kuyruk” veri…"
publishedAt: "2025-07-14"
author: "hevidar tekin"
icon: "blinker"
topic: "code"
tags: ["veri-yapıları", "queue", "programlama", "kuyruk", "bilgisayar-mühendisliği"]
---

*Düşün ki markettesin ve kasada ödeme sırasındasın. Sen sıraya ilk girdin, senin önünde kimse yok. Kasaya ulaşan ilk kişi sen olacaksın, çünkü sırada* ***ilk gelen ilk çıkar*** *prensibi vardır.*

*İşte Queue, yani “Kuyruk” veri yapısı tam da bu mantıkla çalışır:* ***FIFO (First In, First Out)****: “İlk Giren İlk Çıkar”.*

*Yani kuyruğa eklenen ilk eleman, en önce çıkarılır. Yeni eklenen elemanlar ise kuyruğun sonuna eklenir ve sıra bekler.*

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/queue-kuyruk-veri-yapisi-nedir-01.webp)

*Queue(Kuyruk) yapısında kavramlar vardır.Bunları bilmek bizim için önemlidir.*

***1-Front:*** Kuyruğun **önü**, yani sırada **ilk bulunan** elemanın olduğu yer.  
 → Dequeue (çıkarma) işlemi hep **front**’tan yapılır.

***2-Rear:* Rear:** Kuyruğun **arkası**, yani sıraya **son eklenen** elemanın bulunduğu yer.  
 → Enqueue (ekleme) işlemi hep **rear**’dan yapılır.

***3- Enqueue:*** *Kuyruğa yeni eleman eklemek (Market kuyruğuna yeni müşteri gelmesi gibi)*

***4-Dequeue:*** *Kuyruğun en önünden eleman çıkarmak (Kasadan ödeme yapan müşteri gibi)*

#### Queue (Kuyruk) Nerelerde kullanılır?

*Queue (Kuyruk) veri yapısı, günlük hayatta ve bilgisayar bilimlerinde oldukça önemli bir yer tutar. Market kasasında ya da sinema bilet kuyruğunda olduğu gibi, ilk gelenin ilk işlem görmesi gereken durumlarda kullanılır. Yazıcı kuyruğu (print queue) da buna bir örnektir; belgeler yazdırılmak üzere sıraya girer ve ilk gönderilen belge ilk yazdırılır. İşletim sistemlerinde görevler sırayla işlenir, bu da bir tür kuyruk mantığıdır. Ayrıca ağ üzerinden veri gönderiminde veri paketleri sıraya alınır ve sırasıyla iletilir. Klavye girdileri de bir kuyrukta tutulur; tuşlara bastığında veriler sırayla işlenir. Bu örneklerin ortak noktası, her birinin “ilk gelen ilk çıkar” (FIFO) prensibiyle çalışmasıdır.*

```
using system;  
class Node{  
public int data;  
public Node next;  
  
public Node(int data){  
this.data=data  
this.next=null;  
}  
}  
class Queue{  
private Node front; //Baş (ilk gelen)  
private Node rear; //son(son gelen)  
  
//KUYRUĞA ELEMAN EKLEME  
public void Enqueue(int data){  
Node newNode= new Node(data);  
  
if(rear==null){  
front = rear = newNode;  
}  
else{  
rear.next = newNode;  
rear=newNode;  
}  
}  
//KUYRUKTAN ELEMAN SİLME  
public void Dequeue(){  
if(IsEmpety()){  
  Console.WriteLine("Kuyruk boş! Çıkarılacak eleman yok.");  
return;  
}  
console.WritLine("Dequeue"+front.data);  
front=front.next;  
if(front==null){  
rear=null;  
}  
}  
public void peek(){  
if(IsEmpty()){  
console.WritLine("kuyruk boş, gösterilecek eleman yok!");  
return;  
}  
console.WriitLine("Front Element"+front.data);  
 public bool IsEmpty()  
    {  
        return front == null;  
    }  
}  
class program{  
  
static void main(){  
Queue queue = new queue();  
queue.Dequeue(); // kuyruk boş uyarısı verir  
queue.pekk();    // kuyruk boş uyarısı verir  
queue.Enqueue(20);  
queue.Enqueue(97);  
queue.Enqueue(23);  
queue.peek(); //20 gösterir  
  
queue.Dequeue(); //20 çıkar  
queue.Dequeue(); //97 çıkar  
queue.Dequeue(); //23 çıkar  
queue.Dequeue(); //kuyruk boş uyarısı verir  
}  
  
}  
  
}
```

---
