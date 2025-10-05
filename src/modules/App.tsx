import React from 'react';

export function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 12,
      fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji'
    }}>
      <h1>PWA React TS</h1>
      <p>Готово к установке на Android и другие платформы.</p>
      <button onClick={() => alert('Hello PWA!')}>Проверка</button>
    </div>
  );
}


