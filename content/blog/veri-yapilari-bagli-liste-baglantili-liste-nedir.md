---
title: "Veri Yapıları-Bağlı Liste(Bağlantılı Liste) Nedir?"
summary: "Yazılım öğrenirken veri yapıları konusunu mutlaka öğrenmelisiniz. Bu yapılar arasında bağlı listeler (linked list), özellikle dinamik veri yönetimi açısından oldukça önemli bir yere sahiptir. Bu yazıda, bağlı listenin…"
publishedAt: "2025-07-09"
author: "hevidar tekin"
icon: "network"
topic: "code"
tags: []
---

Yazılım öğrenirken veri yapıları konusunu mutlaka öğrenmelisiniz. Bu *yapılar arasında bağlı listeler (linked list), özellikle dinamik veri yönetimi açısından oldukça önemli bir yere sahiptir.  
 Bu yazıda, bağlı listenin ne olduğunu, neden ihtiyaç duyulduğunu ve nasıl çalıştığını adım adım, sade ve anlaşılır bir şekilde açıklayacağım. Ayrıca C# diliyle yazılmış basit bir örnek kodla konuyu pekiştireceğim.  
 Eğer veri yapılarına yeni başladıysan ya da bağlı listeleri anlamakta zorlanıyorsan, doğru yerdesin.*

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/veri-yapilari-bagli-liste-baglantili-liste-nedir-01.webp)

#### Bağlı Liste Nedir?

*Bağlı liste, verilerin korunması için kullanılan özel bir veri yapısıdır. Basitçe söylemek gerekirse,* ***bir zincir gibi birbirine düğümlerden(düğümlerden) oluşur.*** *Her düğüm, içinde bir veri tutar ve aynı zamanda bir sonraki verinin adresini gösteren bir pointer(işaretçi) bulundurur. Böylece düğümler ardışık olarak toplanır.*

#### **Neden Liste Bağlı Kullanılır?**

*Bağlı listeler, veriyle çalışırken sağladığı esneklik nedeniyle tercih edilir. Dizi gibi sabit ve belirlenmiş boyutlardaki yapılar bazen yetersiz olabilir. Ancak bağlı listeler bu sınırlamaları ortadan kaldırır. Bağlı liste kullanmanın başlıca avantajları şunlardır:*

***a) Belleği Verimli Kullanma:*** *Bağlı listede, yalnızca ihtiyaç duyulan kadar* *düğüm oluşturulur. Fazladan yer ayırmaya gerek kalmaz. Veri miktarı arttıkça yeni düğümler eklenebilir; azaldıkça düğümler silinebilir.*

***b) Kolay Ekleme ve Silme İşlemleri:*** *Dizilerde ortadan eleman seçmek ya da çıkarmak zor olabilir çünkü elemanların kaydırılması gerekir.* Bağlı listelerde ise yalnızca işaretçiler güncellenerek ekleme/silme işlemi kolayca yapılabilir.

***c) Bellek Parçalanması Sorunu Yaşanmaz:*** *Bağlı listeler, belleğin farklı yerlerinde dağınık şekilde yerleşebilir. Düğümlerin ardışık adreslerde bulunması gerekmediğinden bellek daha verimli kullanılabilir.*

***d) Sınırlı Kaynak Ortamlarında Avantajlıdır:*** *Gömülü sistemler gibi kısıtlı bellekli ortamlarda, bağlı listeler sayesinde bellek yönetimi daha esnek yapılabilir.*

#### **Liste Bağlı Türleri Nelerdir?**

1. ***Tek Yönlü Bağlı Liste (Singly Linked List)***
2. ***Çift Yönlü Bağlı Liste (Doubly Linked List)***
3. ***Dairesel Tek Yönlü Bağlı Liste (Circular Singly Linked List)***
4. ***Dairesel Çift Yönlü Bağlı Liste (Circular Doubly Linked List)***

#### **1)*Tek Yönlü Bağlı Liste (Singly Linked List)***

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/veri-yapilari-bagli-liste-baglantili-liste-nedir-02.webp)

*Bu, en temel bağlı liste türüdür. Düğüm içerisinde 2 adet değişken bulunur, bunlardan biri veri(veri) diğeri ise düğümün adresi(işaretçi) bir sonraki düğümün adresi tutar. Yani listeyi sadece ileriye doğru gezebilirsin geriye dönemezsin. Head adresi kaybedildiğinde bağlantılı liste yapısına erişim mümkün değildir. Görev listeleri, basit takibi yapılması gereken yapılar, kuyruk(sıra) uygulamaları gibi yapılarda kullanılır.*

#### 2)***Çift Yönlü Bağlı Liste (Doubly Linked List)***

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/veri-yapilari-bagli-liste-baglantili-liste-nedir-03.webp)

*Çift yönlü bağlı listede veri 2 pointer bulundurur. Önceki düğümün adresini tutan (prev) ve sonraki düğümün adresini tutan (next) pointerler bulunur . Bu sayede listeyi hem ileri hem de geriye doğru gezebilirsin. Linked list üzerinde head kaybedilse bile bir veri parçasını kullanarak head bulunabilir. Web tarayıcı geçmişi (geri/ileri tuşları), müzik çalar uygulamaları gibi yapılarda kullanılır.*

#### 3)***Dairesel Tek Yönlü Bağlı Liste (Circular Singly Linked List)***

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/veri-yapilari-bagli-liste-baglantili-liste-nedir-04.webp)

*Dairesel bağlı listede her veri tıpkı tek yönlü bağlı liste gibi davranır. Kendinden sonraki verileri gösteren bu yapıda son veri null değeri yerine head işaretçisini gösterir.Bu türde listenin* ***son düğümü ilk düğüme tekrar bağlanır.*** *Yani liste bir döngü oluşturur ve* ***başlangıç ile bitiş arasında kesinti olmaz.****Head kaybedilse bile bir veri parçasından tekrar head bulunabilir veya liste üzerinde iterasyon gerçekleştirilebilir.* Oyunlarda oyuncular sırayla hareket ettiğinde (örneğin Monopoly), döngüsel işlem yapan görevlerde, müzik listelerinde “tekrar çal” özelliği gibi yerlerde kullanılır.

#### ***3)Dairesel Çift Yönlü Bağlı Liste (Circular Doubly Linked List)***

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/veri-yapilari-bagli-liste-baglantili-liste-nedir-05.webp)

*Bu bağlı liste türü,* ***çift yönlü bağlı listenin dairesel bir versiyonudur.*** *Her düğüm hem bir önceki düğüme hem de bir sonraki düğüme bağlıdır. Ayrıca listenin* ***ilk düğümünün “önceki” bağlantısı son düğümü****,* ***son düğümünün “sonraki” bağlantısı da ilk düğümü gösterir.*** *Böylece liste uç uca bağlanmış bir çember gibi olur. Bu nedenle head kaybedilse bile bulunabilir.*

**Tek Yönlü Bağlı Listede Başa Eleman Ekleme (Insert at Head)**

*Listenin başına eleman eklemek istediğimizde, yapmamız gereken tek şey yeni düğümü oluşturup, onun “next” bağlantısını mevcut ilk düğümü göstermesi için ayarlamaktır. Sonra bu yeni düğüm artık listenin yeni başı olur.*

```
// Node sınıfı  
public class Node  
{  
    public int Data;  
    public Node Next;  
  
    public Node(int data)  
    {  
        Data = data;  
        Next = null;  
    }  
}  
  
// Bağlı liste sınıfı  
public class LinkedList  
{  
    public Node Head;  
  
    // Başa eleman ekleme metodu  
    public void AddToHead(int newData)  
    {  
        Node newNode = new Node(newData); // Yeni düğüm oluştur  
        newNode.Next = Head;              // Yeni düğüm, eski başı göstersin  
        Head = newNode;                   // Artık yeni düğüm baş olsun  
    }
```

#### Tek Yönlü Bağlı Listede Sona Eleman Ekleme (Insert at Tail)

*Bunun için önce yeni bir düğüm oluştururuz; eğer liste boşsa, bu yeni düğüm doğrudan listenin başı olur. Ama liste doluysa, baştan başlayarak listenin sonuna kadar ilerleriz ve son düğümün* *Next bağlantısını yeni düğüme bağlarız. Böylece yeni eleman, listenin en sonuna eklenmiş olur. Düşün ki bir kuyruk var ve biz en sona geçiyoruz, önceki sıradakiler yerinden kalkmıyor; sadece biz en arkada yerimizi alıyoruz. Sona eleman eklemek, başa eklemeye göre biraz daha zaman alır çünkü son düğümü bulmak gerekir ama işlemin mantığı oldukça basittir ve çoğu zaman ihtiyaç duyulan bir işlemdir.*

```
public void AddToTail(int newData)  
{  
    Node newNode = new Node(newData);  
  
    // Eğer liste boşsa, yeni düğüm baş olur  
    if (Head == null)  
    {  
        Head = newNode;  
        return;  
    }  
  
    // Listenin sonuna git  
    Node current = Head;  
    while (current.Next != null)  
    {  
        current = current.Next;  
    }  
  
    current.Next = newNode; // Son düğümün next’i yeni düğüm olsun  
}
```

#### Tek Yönlü Bağlı Listede Belirli Bir Konuma Eleman Ekleme (Insert at Position)

*Bağlı listede belirli bir konuma eleman eklemek, sıra bekleyen insanların arasına yeni bir kişinin girmesi gibidir. Diyelim ki bir arkadaşını sıradaki 3. kişinin yanına eklemek istiyorsun. İlk olarak sıranın başından başlayarak, 3. kişiye kadar ilerlersin. O kişinin hemen arkasına arkadaşını yerleştirirsin; ama bunu yaparken bağlantıları da düzgün kurmalısın: yeni gelen, önündeki kişiye bağlanır; arkadaki kişi de artık yeni geleni takip eder.*

```
public void InsertAtPosition(int newData, int position)  
{  
    Node newNode = new Node(newData);  
  
    // Eğer başa eklenmek isteniyorsa  
    if (position == 0)  
    {  
        newNode.Next = Head;  
        Head = newNode;  
        return;  
    }  
  
    Node current = Head;  
    for (int i = 0; i < position - 1; i++)  
    {  
        if (current == null) return; // Pozisyon hatalıysa çık  
        current = current.Next;  
    }  
  
    newNode.Next = current.Next;  
    current.Next = newNode;  
}
```

#### Tek Yönlü Bağlı Listede Eleman Silme

*Veri bulunduğunda, önceki düğümün* *Next’i silinmek istenen düğümün sonrasını gösterir. Böylece hedef düğüm bağlantıdan kopar.*

```
public void DeleteNode(int value)  
{  
    // İlk düğüm silinecekse  
    if (Head != null && Head.Data == value)  
    {  
        Head = Head.Next;  
        return;  
    }  
  
    Node current = Head;  
    while (current != null && current.Next != null && current.Next.Data != value)  
    {  
        current = current.Next;  
    }  
  
    // Eğer silinecek veri bulunduysa  
    if (current != null && current.Next != null)  
    {  
        current.Next = current.Next.Next;  
    }  
}
```

#### Tek Yönlü Bağlı Listede Eleman Arama(search)

```
public bool Search(int value)  
{  
    Node current = Head;  
    while (current != null)  
    {  
        if (current.Data == value)  
            return true;  
        current = current.Next;  
    }  
    return false;  
}
```

#### Listeyi yazdırma (Print)

```
public void PrintList()  
{  
    Node current = Head;  
    while (current != null)  
    {  
        Console.Write(current.Data + " → ");  
        current = current.Next;  
    }  
    Console.WriteLine("null");  
}
```

#### Doubly Linked List(Doğrusal Çift Yönlü Bağlı Liste)

**Insert at the Beginning (Doubly Linked List)**

```
public class Node{  
  
public int data;  
public Node prev;  
public Node next;  
  
public Node(int data){  
  
this.data=data;  
this.prev=null;  
this.next=null;  
  
}  
  
}  
public class DoublyLinkedList{  
private Node head;  
public DoublyLinkedList(){  
head=null;  
}  
}  
public void BasaEkle(int veri){  
Node yeni=new Node(veri);  
if(head==null){  
head=yeni;  
}  
else{  
  
yeni.next=head;  
head.prev=yeni;  
head=yeni;  
  
}  
}
```

**Insert at the End (Doubly Linked List)**

```
public void SonaEkle(int veri){  
Node yeni=new Node(yeni);  
if(head==null){  
head=yeni;  
return;  
}  
else{  
Node temp=head  
while(temp.next!=null){  
temp=temp.next;  
  
}  
temp.next=yeni;  
yeni.prev=temp;  
  
}  
  
}
```

**Position-Based Insertion (Doubly Linked List)**

```
public void EklePozisyona(int pozisyon,int veri){  
Node yeni= new Node(veri);  
if(pozisyon==0){  
BasaEkle(veri);  
return;  
}  
Node temp=head;  
int sayac=0;  
while(temp!=null && sayac<pozisyon-1){  
temp=temp.next;  
sayac++;  
}  
if(temp==null){  
SonaEkle(veri);  
return;  
}  
yeni.next=temp.next;  
yeni.prev=temp;  
if(temp.next!=null){  
temp.next.prev=yeni;  
temp.next=yeni;  
yeni.prev=temp;  
}  
}
```

**Delete from the Beginning (Doubly Linked List)**

```
public void SilBaştan(){  
  
if(head==null){  
  
Console.WriteLine("Liste boşş");  
}  
head=head.next;  
  
if(head!=null){  
  
head.prev=null;  
}  
}
```

**Delete from the End (Doubly Linked List)**

```
public void SilSondan(){  
  
if(head==null){  
  
Console.WriteLine("Liste boşş");  
  
return;  
}  
if(head.next==null){  
  
head=null;  
  
return;  
}  
Node temp=head;  
  
while(temp.next!=null){  
  
temp=temp.next;  
  
}  
temp.prev.next=null;  
  
}
```

**Search for a Node by Value**

```
public bool Ara(int arananVeri){  
  
Node temp=head;  
  
while(temp!=null){  
  
if(temp.data==arananVeri)  
return true;  
  
temp=temp.next;  
}  
return false;  
}
```

**Delete a Node by Value**

```
Public void SilDegereGöre(){  
Node temp=head;  
if(temp==null){  
Console.WriteLine("Liste boşş");  
}  
if(temp==head){  
SilBastan();  
return;  
}  
if(temp.next!=null){  
temp.next.prev=temp.prev;  
}  
if(temp.prev!=null){  
temp.prev.next=temp.next;  
}  
}
```

#### Circular Singly Linked List(Dairesel Tek Yönlü Bağlı Liste)

**Insert at the Beginning (Listenin Başına Ekleme)**

```
public class Node{  
public int data;  
public Node next;  
  
public Node(int data){  
this.data=data;  
this.next=null;  
}  
}  
public class CircularSinglyLinkedList  
{  
private Node head;  
  
public CircularSinglyLinkedList()  
{  
head=null;  
}  
}  
public void InsertBeginning(int data){  
Node newNode=new Node(data);  
if(head==null){  
head=newNode;  
head.next=head;  
return;  
}  
Node temp=head;  
while(temp.next!=head){  
temp=temp.next;  
}  
temp.next=newNode;  
newNode.next=head;  
head=newNode;  
}
```

**Insert at the End(Listenin Sonuna Ekleme)**

```
public void InsertEnd(int data){  
Node newNode=new Node(data);  
if(head==null){  
head=newNode;  
head.next=head;  
return;  
}  
Node temp =head;  
while(temp.next!=head){  
temp=temp.next;  
}  
temp.next=newNode;  
newNode.next=head;  
}
```

**Search for a Node by Value — Değere Göre Eleman Arama**

```
public bool Search(int target)  
{  
    if (head == null)  
        return false; // Liste boş  
  
    Node temp = head;  
    do  
    {  
        if (temp.data == target)  
            return true;  
  
        temp = temp.next;  
    }  
    while (temp != head);  
  
    return false; // Bulunamadı  
}
```

**Circular Singly Linked List(Delete Node)**

```
public void Delete(int value)  
{  
    if (head == null)  
    {  
        Console.WriteLine("List is empty.");  
        return;  
    }  
  
    Node current = head, prev = null;  
  
    // Head node needs to be deleted  
    if (head.data == value)  
    {  
        if (head.next == head) // Only one node  
        {  
            head = null;  
            Console.WriteLine("Node deleted. List is now empty.");  
            return;  
        }  
  
        // Find the last node  
        Node last = head;  
        while (last.next != head)  
            last = last.next;  
  
        last.next = head.next;  
        head = head.next;  
        Console.WriteLine("Head node deleted.");  
        return;  
    }  
  
    // Other than head  
    do  
    {  
        prev = current;  
        current = current.next;  
  
        if (current.data == value)  
        {  
            prev.next = current.next;  
            Console.WriteLine("Node deleted.");  
            return;  
        }  
    } while (current != head);  
  
    Console.WriteLine("Value not found in the list.");  
}
```

#### **Circular Doubly Linked List(Dairesel Çift Yönlü Bağlı Listeler)**

**Add node to the end**

```
class DNode  
{  
    public int data;  
    public DNode next;  
    public DNode prev;  
  
    public DNode(int d)  
    {  
        data = d;  
        next = prev = null;  
    }  
}  
  
class CircularDoublyLinkedList  
{  
    DNode head = null;  
  
    // 🟢 Add node to the end  
    public void Add(int data)  
    {  
        DNode newNode = new DNode(data);  
  
        if (head == null)  
        {  
            // İlk düğüm ekleniyor  
            head = newNode;  
            newNode.next = newNode;  
            newNode.prev = newNode;  
        }  
        else  
        {  
            // tail zaten head.prev'dir  
            DNode tail = head.prev;  
  
            tail.next = newNode;  
            newNode.prev = tail;  
            newNode.next = head;  
            head.prev = newNode;  
        }  
    }  
  
    // 🟢 Listeyi yazdırmak için:  
    public void PrintList()  
    {  
        if (head == null)  
        {  
            Console.WriteLine("List is empty.");  
            return;  
        }  
  
        DNode temp = head;  
        do  
        {  
            Console.Write(temp.data + " ");  
            temp = temp.next;  
        } while (temp != head);  
  
        Console.WriteLine();  
    }  
}
```

**Delete node with specific value**

```
public void Delete(int value)  
    {  
        if (head == null) return;  
  
        DNode current = head;  
  
        // Tek elemanlı liste  
        if (current.data == value && current.next == head)  
        {  
            head = null;  
            return;  
        }  
  
        do  
        {  
            if (current.data == value)  
            {  
                current.prev.next = current.next;  
                current.next.prev = current.prev;  
  
                if (current == head)  
                    head = current.next;  
  
                return;  
            }  
            current = current.next;  
        } while (current != head);  
    }
```

**Search a value**

```
    public bool Search(int value)  
    {  
        if (head == null) return false;  
  
        DNode temp = head;  
        do  
        {  
            if (temp.data == value)  
                return true;  
            temp = temp.next;  
        } while (temp != head);  
  
        return false;  
    }
```

---
