import './App.css';

// Componente hijo: props desestructuradas directamente en los parámetros
function TarjetaGenio({ nombre, profesion, resena }) {
  return (
    <div className="tarjeta">
      <h3>{nombre}</h3>
      <div className="profesion">{profesion}</div>
      <p className="resena">{resena}</p>
      <div className="footer-card">✨ legado tecnológico</div>
    </div>
  );
}

// Componente padre App
function App() {
  // Lista de genios con nombre, profesión y reseña
  const genios = [
    {
      id: 1,
      nombre: 'Ada Lovelace',
      profesion: 'Matemática y primera programadora',
      resena:
        'Describió el primer algoritmo destinado a ser procesado por una máquina, visión adelantada a su época.',
    },
    {
      id: 2,
      nombre: 'Alan Turing',
      profesion: 'Matemático, criptógrafo',
      resena:
        'Padre teórico de la computación, descifró Enigma y formalizó el concepto de algoritmo y máquina de Turing.',
    },
    {
      id: 3,
      nombre: 'Grace Hopper',
      profesion: 'Científica computacional',
      resena:
        "Creadora del primer compilador, popularizó el lenguaje COBOL y acuñó el término 'debugging'.",
    },
    {
      id: 4,
      nombre: 'Linus Torvalds',
      profesion: 'Ingeniero de software',
      resena:
        'Creó el núcleo Linux y el sistema de control de versiones Git, fundamentales en el software libre.',
    },
    {
      id: 5,
      nombre: 'Margaret Hamilton',
      profesion: 'Ingeniera de software',
      resena:
        "Lideró el desarrollo del software de navegación del Apolo 11; acuñó el término 'ingeniería de software'.",
    },
    {
      id: 6,
      nombre: 'Tim Berners-Lee',
      profesion: 'Científico de la computación',
      resena:
        'Inventó la World Wide Web, el primer navegador y protocolos HTTP y HTML.',
    },
  ];

  return (
    <div className="app-container">
      <h1>🧠 Genios de la Computación</h1>
      <div className="subtitulo">Pioneros que cambiaron el mundo digital</div>
      <div className="tarjetas-grid">
        {genios.map((genio) => (
          <TarjetaGenio
            key={genio.id}
            nombre={genio.nombre}
            profesion={genio.profesion}
            resena={genio.resena}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
