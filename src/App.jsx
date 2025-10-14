import React from 'react';

export default function App() {
  return (
    <div className="container">
      <h1>Saya Aviezena</h1>
      <p>Ini portofolio saya.</p>
      <img src="/profile.jpg" alt="Foto Profil" width="200" />

      <ul>
        <li>
          <strong>Proyek 1:</strong>{' '}
          <a
            href="https://www.instagram.com/aviz_zeuna?igsh=djZqdHp..."
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </li>
        <li>
          <strong>Proyek 2:</strong>{' '}
          <a
            href="https://www.facebook.com/share/16JKuqoA4M/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>
        </li>
        <li>
          <strong>Proyek 3:</strong>{' '}
          <a
            href="https://youtube.com/@muhamadavizenaismatulloh"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>
        </li>
      </ul>
    </div>
  );
}
