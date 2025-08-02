// Gencer Otomotiv - Basit Web Sitesi
// React + Tailwind kullanılarak yapılmıştır

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function GencerOtomotiv() {
  const [payment, setPayment] = useState({ name: "", amount: "", card: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Tahsilat Bilgisi:", payment);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-red-600 text-white py-6 shadow">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold">Gencer Otomotiv</h1>
          <p className="text-sm">Güvenli Araç Alım-Satım Merkezi</p>
        </div>
      </header>

      <main className="container mx-auto py-10 px-4">
        <section className="mb-10 text-center">
          <h2 className="text-2xl font-semibold mb-4">Hoş Geldiniz!</h2>
          <p>
            Gencer Otomotiv olarak, uygun fiyatlı ve kaliteli araçları sizinle buluşturuyoruz. 
            Aşağıdan taksit ödemelerinizi güvenli şekilde yapabilirsiniz.
          </p>
        </section>

        <section id="tahsilat" className="max-w-xl mx-auto">
          <Card className="p-6 shadow-md">
            <CardContent>
              <h3 className="text-xl font-bold mb-4 text-center">Taksit Ödeme</h3>
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    placeholder="Ad Soyad"
                    value={payment.name}
                    onChange={(e) => setPayment({ ...payment, name: e.target.value })}
                    required
                  />
                  <Input
                    type="number"
                    placeholder="Ödeme Tutarı (₺)"
                    value={payment.amount}
                    onChange={(e) => setPayment({ ...payment, amount: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Kart Numarası (Örnek)"
                    value={payment.card}
                    onChange={(e) => setPayment({ ...payment, card: e.target.value })}
                    required
                  />
                  <Button type="submit" className="w-full">
                    Ödeme Yap
                  </Button>
                </form>
              ) : (
                <p className="text-green-600 text-center font-medium">Ödemeniz alınmıştır, teşekkür ederiz.</p>
              )}
            </CardContent>
          </Card>
        </section>

        <section className="mt-20 text-center">
          <h4 className="text-lg font-bold">İletişim</h4>
          <p className="mt-2">Telefon: <a href="tel:+905336879791" className="text-red-600">+90 533 687 97 91</a></p>
          <p>Adres: Mehmet Akif Ersoy Mahallesi 590. Sokak No:5, Gencer Otomotiv, Merkez/Nevşehir</p>
          <p>Instagram: <a href="https://instagram.com/gencerotomotiv50" target="_blank" className="text-blue-600">@gencerotomotiv50</a></p>
        </section>
      </main>

      <footer className="bg-gray-800 text-white text-center py-4 mt-10">
        <p>© {new Date().getFullYear()} Gencer Otomotiv - Tüm Hakları Saklıdır.</p>
      </footer>
    </div>
  );
}
