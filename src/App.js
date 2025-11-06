import React, { useState, useEffect } from "react";
import "./App.css"; // Stil dosyası
// __define-ocg__

export default function CicekToplamaOyunu() {
  const [cicekler, setCicekler] = useState([]);
  const [skor, setSkor] = useState(0);
  const cicekEmojileri = ["🌸", "🌻", "🌼", "🌷", "🌹"];
  const cicekSayisi = 15;
  const varOcg = "çiçek-toplama"; // Türkçe değişken

  // Rastgele çiçek üretme
  const rastgeleCicek = (id) => ({
    id,
    emoji: cicekEmojileri[Math.floor(Math.random() * cicekEmojileri.length)],
    x: Math.random() * 90,
    y: Math.random() * 70,
  });

  // Başlangıçta çiçekleri oluştur
  const cicekleriOlustur = () => {
    const yeniCicekler = Array.from({ length: cicekSayisi }).map((_, i) =>
      rastgeleCicek(i)
    );
    setCicekler(yeniCicekler);
    setSkor(0);
  };

  useEffect(() => {
    cicekleriOlustur();
  }, []);

  // Çiçek tıklama olayı
  const cicekTopla = (id) => {
    setSkor((onceki) => onceki + 1);
    setCicekler((oncekiCicekler) =>
      oncekiCicekler.map((c) =>
        c.id === id ? rastgeleCicek(id) : c // tıklanan çiçeği yeniden oluştur
      )
    );
  };

  return (
    <div className="oyun-alani">
      <div className="ust-bar">
        <h2>🌼 Skor: {skor}</h2>
        <button className="btn" onClick={cicekleriOlustur}>
          🔄 Sıfırla
        </button>
      </div>

      <div className="cicek-alani">
        {cicekler.map((cicek) => (
          <span
            key={cicek.id}
            className="cicek"
            style={{
              left: `${cicek.x}%`,
              top: `${cicek.y}%`,
            }}
            onClick={() => cicekTopla(cicek.id)}
          >
            {cicek.emoji}
          </span>
        ))}
      </div>
    </div>
  );
}
