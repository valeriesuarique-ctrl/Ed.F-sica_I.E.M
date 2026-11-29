import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

const sections = [
  {
    art: 'deportes',
    title: 'Deportes',
    description: 'Conoce las reglas y características de cada deporte.',
    path: '/deportes',
  },
  {
    art: 'recuerdos',
    title: 'Recuerdos',
    description: 'Revive los mejores momentos deportivos.',
    path: '/recuerdos',
  },
  {
    art: 'aula',
    title: 'Aula de Educación Física',
    description: 'Aprende sobre movimiento, deporte y actividad física.',
    path: '/aula',
  },
  {
    art: 'identidad',
    title: 'Identidad institucional',
    description: 'Conoce nuestra misión, visión, valores y objetivos.',
    path: '/identidad',
  },
]

function CardArt({ type }) {
  const images = {
    deportes: '/deportes.png',
    recuerdos: '/recuerdos.png',
    aula: '/aula.png',
    identidad: '/identidad.png',
  }

  return (
    <img
      className={`section-art art-${type}`}
      src={images[type]}
      alt=""
      aria-hidden="true"
    />
  )
}

const sports = [
  {
    name: 'Voleibol',
    category: 'Deporte colectivo',
    description:
      'El voleibol es un deporte de equipo en el que dos conjuntos se enfrentan separados por una red. Los jugadores utilizan principalmente las manos y los brazos para pasar el balón y enviarlo al campo contrario.',
    objective:
      'Conseguir puntos haciendo que el balón toque el suelo del campo rival o provocando una infracción del equipo contrario.',
    howToPlay:
      'El juego comienza con un saque que envía el balón al campo contrario. El equipo receptor organiza sus toques para controlar el balón, preparar un ataque y devolverlo por encima de la red.',
    rules: [
      'Cada equipo tiene seis jugadores en la cancha.',
      'Cada equipo dispone de un máximo de tres toques para devolver el balón, sin contar el contacto del bloqueo.',
      'Un mismo jugador no puede realizar dos contactos consecutivos, salvo las excepciones contempladas en el reglamento.',
      'Los jugadores realizan una rotación cuando recuperan el derecho al saque.',
      'Un set se juega normalmente a 25 puntos y requiere una diferencia mínima de dos puntos.',
      'El partido se gana al conseguir tres sets.',
      'El balón puede tocar cualquier parte del cuerpo, de acuerdo con las reglas del juego.',
    ],
    techniques: [
      'Saque: acción que inicia cada jugada.',
      'Recepción: primer contacto para controlar el balón enviado por el rival.',
      'Voleo: pase realizado generalmente con las yemas de los dedos.',
      'Golpe de antebrazos: técnica utilizada para recibir y dirigir el balón.',
      'Remate: golpe ofensivo que busca enviar el balón al suelo contrario.',
      'Bloqueo: acción realizada cerca de la red para detener o desviar un ataque.',
    ],
    equipment: [
      'Balón de voleibol.',
      'Red y postes de soporte.',
      'Cancha delimitada.',
      'Uniforme deportivo.',
      'Rodilleras como elemento de protección opcional.',
    ],
    benefits: [
      'Mejora los reflejos y la coordinación.',
      'Desarrolla la capacidad de salto y desplazamiento.',
      'Fortalece la comunicación y la cooperación.',
      'Estimula la concentración y la anticipación.',
      'Favorece el respeto por las reglas y los compañeros.',
    ],
  },
  {
    name: 'Fútbol',
    category: 'Deporte colectivo',
    description:
      'El fútbol es un deporte de equipo en el que dos conjuntos se enfrentan en una cancha rectangular. Los jugadores utilizan principalmente los pies para controlar, conducir y pasar el balón, mientras intentan marcar goles en la portería contraria.',
    objective:
      'Conseguir más goles que el equipo rival al finalizar el partido. Para lograrlo, los jugadores deben combinar pases, desplazamientos, estrategias ofensivas y acciones defensivas.',
    howToPlay:
      'El partido comienza con un saque desde el centro del campo. Los equipos buscan avanzar mediante pases y conducciones para acercarse a la portería contraria. Mientras un equipo ataca, el otro intenta recuperar el balón y evitar el gol.',
    rules: [
      'Cada equipo cuenta con once jugadores en el campo, incluido el guardameta.',
      'El partido oficial se divide en dos tiempos de 45 minutos, con un descanso entre ellos.',
      'Los jugadores de campo no pueden tocar intencionalmente el balón con las manos o los brazos.',
      'El guardameta puede utilizar las manos dentro de su propia área penal, bajo las condiciones del reglamento.',
      'Se sancionan las faltas, el juego peligroso y determinadas conductas antideportivas.',
      'El fuera de juego se aplica cuando un jugador participa en la jugada desde una posición adelantada según las condiciones del reglamento.',
    ],
    techniques: [
      'Pase: permite enviar el balón a un compañero y construir jugadas colectivas.',
      'Recepción: consiste en controlar el balón después de recibir un pase.',
      'Conducción: permite avanzar con el balón manteniendo el control.',
      'Regate: se utiliza para superar a un adversario mediante movimientos y cambios de dirección.',
      'Remate: es la acción de golpear el balón para intentar marcar un gol.',
      'Cabeceo: permite jugar el balón utilizando la cabeza.',
    ],
    equipment: [
      'Balón de fútbol.',
      'Dos porterías con sus respectivas redes.',
      'Uniforme deportivo y espinilleras.',
      'Calzado adecuado para la superficie de juego.',
      'Cancha delimitada con sus líneas reglamentarias.',
    ],
    benefits: [
      'Mejora la resistencia cardiovascular y la capacidad de desplazamiento.',
      'Desarrolla la coordinación entre la vista y los movimientos del cuerpo.',
      'Favorece la comunicación y el trabajo en equipo.',
      'Fortalece la toma de decisiones en situaciones de juego.',
      'Promueve la disciplina, el respeto y la responsabilidad colectiva.',
    ],
  },
  {
    name: 'Baloncesto',
    category: 'Deporte colectivo',
    description:
      'El baloncesto es un deporte en el que dos equipos compiten por introducir un balón en la canasta del adversario. Combina desplazamientos, saltos, lanzamientos y estrategias de ataque y defensa.',
    objective:
      'Obtener la mayor cantidad de puntos encestando el balón en la canasta del equipo contrario y evitando que el rival consiga anotaciones.',
    howToPlay:
      'Los jugadores avanzan botando o pasando el balón. El equipo atacante busca crear espacios para realizar lanzamientos, mientras el equipo defensor intenta recuperar la posesión o impedir que el balón llegue a la canasta.',
    rules: [
      'Cada equipo tiene cinco jugadores en la cancha.',
      'Los partidos oficiales se dividen en cuatro periodos de diez minutos según las reglas FIBA.',
      'El jugador debe botar el balón para desplazarse con él; caminar sin botarlo constituye una infracción.',
      'Un lanzamiento desde dentro de la línea de triple vale dos puntos.',
      'Un lanzamiento desde fuera de la línea de triple vale tres puntos.',
      'Cada tiro libre convertido vale un punto.',
      'No se permite empujar, sujetar o golpear al adversario de manera antirreglamentaria.',
    ],
    techniques: [
      'Drible: botar el balón para desplazarse por la cancha.',
      'Pase de pecho: enviar el balón directamente desde el pecho hacia un compañero.',
      'Pase picado: hacer rebotar el balón en el suelo antes de que llegue al compañero.',
      'Lanzamiento: ejecutar un tiro hacia la canasta.',
      'Entrada a canasta: aproximarse al aro para realizar un lanzamiento cercano.',
      'Rebote: recuperar el balón después de un lanzamiento fallido.',
      'Defensa: ubicarse y desplazarse para dificultar el ataque rival.',
    ],
    equipment: [
      'Balón de baloncesto.',
      'Tableros y canastas.',
      'Cancha con líneas reglamentarias.',
      'Uniforme deportivo.',
      'Calzado que proporcione estabilidad durante los desplazamientos.',
    ],
    benefits: [
      'Mejora la coordinación, el equilibrio y la agilidad.',
      'Desarrolla la velocidad y la resistencia.',
      'Fortalece la precisión y la coordinación visual y manual.',
      'Estimula la concentración y la toma de decisiones.',
      'Promueve el compañerismo y la cooperación.',
    ],
  },
  {
    name: 'Balonmano',
    category: 'Deporte colectivo',
    description:
      'El balonmano es un deporte colectivo en el que dos equipos utilizan las manos para pasar, controlar y lanzar un balón con el propósito de marcar goles. Se caracteriza por sus desplazamientos rápidos y la combinación de acciones ofensivas y defensivas.',
    objective:
      'Conseguir más goles que el equipo contrario mediante lanzamientos a la portería, utilizando pases y movimientos coordinados.',
    howToPlay:
      'Los jugadores avanzan mediante pases y desplazamientos con el balón. El equipo atacante intenta encontrar espacios para lanzar a portería, mientras el equipo defensor organiza una barrera para impedir las anotaciones.',
    rules: [
      'Cada equipo juega con siete integrantes en la cancha, incluido el guardameta.',
      'Un jugador puede dar hasta tres pasos con el balón sin botarlo.',
      'El jugador puede mantener el balón durante un máximo de tres segundos sin jugarlo.',
      'El área de portería está reservada principalmente para el guardameta.',
      'No se permite sujetar, empujar o golpear al adversario de manera antirreglamentaria.',
      'El encuentro oficial de adultos se divide en dos tiempos de 30 minutos.',
      'Gana el equipo que consiga más goles al finalizar el encuentro.',
    ],
    techniques: [
      'Pase: enviar el balón a un compañero para organizar el ataque.',
      'Recepción: controlar el balón después de un pase.',
      'Bote: hacer rebotar el balón para desplazarse.',
      'Lanzamiento: dirigir el balón hacia la portería.',
      'Finta: realizar un movimiento para engañar al defensor.',
      'Bloqueo defensivo: dificultar el avance o lanzamiento del adversario.',
    ],
    equipment: [
      'Balón de balonmano.',
      'Dos porterías.',
      'Cancha delimitada.',
      'Uniforme deportivo.',
      'Calzado adecuado para la superficie de juego.',
    ],
    benefits: [
      'Mejora la agilidad y la velocidad de reacción.',
      'Desarrolla la coordinación y la precisión.',
      'Fortalece la resistencia y la capacidad de desplazamiento.',
      'Estimula la cooperación y la comunicación.',
      'Promueve el respeto, la disciplina y el juego limpio.',
    ],
  },
  {
    name: 'Atletismo',
    category: 'Deporte individual y colectivo',
    description:
      'El atletismo reúne diferentes disciplinas deportivas relacionadas con las habilidades naturales del movimiento humano. Incluye carreras, saltos, lanzamientos y pruebas combinadas que ponen a prueba la velocidad, la fuerza, la resistencia y la coordinación.',
    objective:
      'Alcanzar el mejor resultado posible en cada prueba, ya sea recorriendo una distancia en el menor tiempo, saltando más alto o más lejos, o lanzando un implemento a mayor distancia.',
    howToPlay:
      'Los participantes compiten en pruebas individuales o por equipos. Cada modalidad tiene una zona de ejecución, una técnica y unas reglas específicas. Los resultados se comparan mediante tiempos, distancias o alturas.',
    rules: [
      'Cada prueba cuenta con reglas específicas que deben respetarse.',
      'En las carreras, los participantes deben mantenerse dentro del recorrido establecido.',
      'En determinadas carreras se utilizan salidas desde bloques y se sancionan las salidas falsas.',
      'En los saltos, los atletas deben realizar el impulso y la caída dentro de las zonas permitidas.',
      'En los lanzamientos, el implemento debe caer dentro del sector válido.',
      'Los resultados se registran mediante cronómetros, mediciones de distancia o mediciones de altura.',
    ],
    techniques: [
      'Salida: posición y reacción inicial para comenzar una carrera.',
      'Carrera: coordinación de pasos, brazos y respiración durante el desplazamiento.',
      'Salto: combinación de carrera de aproximación, impulso, vuelo y caída.',
      'Lanzamiento: movimiento técnico para proyectar un implemento.',
      'Relevos: entrega del testigo entre integrantes de un equipo.',
      'Resistencia: capacidad para mantener un esfuerzo durante un periodo prolongado.',
    ],
    equipment: [
      'Ropa deportiva cómoda.',
      'Calzado adecuado para la modalidad.',
      'Pista o espacio de entrenamiento.',
      'Testigos para las carreras de relevos.',
      'Elementos específicos como vallas, jabalinas, discos o balas, según la prueba.',
    ],
    benefits: [
      'Desarrolla la resistencia física y cardiovascular.',
      'Mejora la velocidad, la fuerza y la coordinación.',
      'Fortalece la disciplina y la constancia.',
      'Permite reconocer y mejorar las capacidades motrices.',
      'Promueve la superación personal y el respeto por los demás participantes.',
    ],
  },
]


const institutionalInfo = {
  mission: `La Institución Educativa Manzanares propende por la formación integral de sus estudiantes, buscando así que sean personas más justas, humanas y competentes a nivel técnico y cultural; a través de:`,

  missionPoints: [
    'La implementación del sistema pedagógico autónomo formulado por Robert Marzano.',
    'La articulación de la media con el SENA, permitiendo así su inserción al mundo laboral.',
    'El fortalecimiento del programa de jornada única como estrategia de ampliación del tiempo de permanencia del estudiante en el medio escolar, el aprovechamiento del tiempo de ocio y el desarrollo de las competencias básicas y ciudadanas, de su talento artístico, cultural, deportivo e intelectual, habilitándolo para ser un integrante activo e importante de la comunidad del cual hagan parte.',
  ],

  vision: `Para el año 2027, sustentada en la propuesta pedagógica planteada por Robert Marzano y en el programa de jornada única como estrategia que garantiza la permanencia del estudiante y la calidad de los procesos pedagógicos y de formación, la Institución Educativa Manzanares será una comunidad líder en la formación de personas más justas y humanas, que posean una alta capacidad empresarial y laboral acorde a las exigencias, necesidades y cambios significativos de un mundo tecnológico globalizado.`,
}


function SportsContent() {
  return (
    <section className="sports-content">
      <div className="sports-intro">
        <span className="sports-eyebrow">EDUCACIÓN FÍSICA IEM</span>
        <h2>El mundo del deporte</h2>
        <p>
          Conoce diferentes disciplinas deportivas, sus objetivos,
          características, reglas y fundamentos técnicos. Aprende cómo
          se practican y descubre todo lo que aportan a tu formación.
        </p>
      </div>

      <div className="sports-list">
        {sports.map((sport, index) => (
          <article className="sport-card" key={sport.name}>
            <div className="sport-heading">
              <span className="sport-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div>
                <span className="sport-category">{sport.category}</span>
                <h3>{sport.name}</h3>
              </div>
            </div>

            <div className="sport-main">
              <div className="sport-overview">
                <h4>¿En qué consiste?</h4>
                <p>{sport.description}</p>

                <h4>Objetivo del deporte</h4>
                <p>{sport.objective}</p>

                <h4>¿Cómo se juega?</h4>
                <p>{sport.howToPlay}</p>
              </div>

              <div className="sport-information">
                <div className="sport-info-block">
                  <h4>Reglas principales</h4>
                  <ul>
                    {sport.rules.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="sport-info-block">
                  <h4>Fundamentos técnicos</h4>
                  <ul>
                    {sport.techniques.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="sport-info-block">
                  <h4>Implementos necesarios</h4>
                  <ul>
                    {sport.equipment.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="sport-info-block">
                  <h4>Beneficios de su práctica</h4>
                  <ul>
                    {sport.benefits.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Header() {
  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <img
          src="/logo.png"
          alt="Logo de la Institución Educativa Manzanares"
          className="brand-logo"
        />

        <span>
          <strong>ED. FÍSICA IEM</strong>
          <small>DEPORTE · UNIÓN · DISCIPLINA</small>
        </span>
      </Link>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <strong>ED. FÍSICA IEM</strong>
      <span>Deporte, esfuerzo y comunidad.</span>
      <span>© 2026 · Todos los derechos reservados.</span>
    </footer>
  )
}

function Home() {
  return (
    <div className="app">
      <Header />

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="eyebrow">
              INSTITUCIÓN EDUCATIVA MANZANARES
            </span>

            <h1>
              EL DEPORTE NOS<br />
              UNE Y NOS <span>IMPULSA.</span>
            </h1>

            <p>
              Un espacio para vivir la pasión deportiva, compartir nuestros
              logros y mantenernos al día con todas las actividades.
            </p>
          </div>

          <div className="hero-decoration">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                width: '100%',
                height: '180px',
              }}
            >
              <span
                style={{
                  fontSize: '120px',
                  position: 'absolute',
                  left: 'calc(50% - 215px)',
                  transform: 'rotate(-15deg)',
                  zIndex: 2,
                }}
              >
                🏀
              </span>

              <span
                style={{
                  fontSize: '165px',
                  position: 'absolute',
                  zIndex: 3,
                }}
              >
                🏐
              </span>

              <span
                style={{
                  fontSize: '120px',
                  position: 'absolute',
                  left: 'calc(50% + 38px)',
                  transform: 'rotate(15deg)',
                  zIndex: 1,
                }}
              >
                ⚽
              </span>
            </div>

            <span className="decoration-text">
              JUEGA · APRENDE · SUPÉRATE
            </span>
          </div>

          <div className="hero-number">I.E.M</div>
        </section>

        <section className="sections-section" id="secciones">
          <div className="section-heading">
            <div>
              <h2>VIVE EL <span>DEPORTE.</span></h2>
            </div>

            <p>
              Encuentra aquí toda la información de nuestra comunidad deportiva.
            </p>
          </div>

          <div className="sections-grid">
            {sections.map((section) => (
              <Link
                className="section-card"
                key={section.title}
                to={section.path}
              >
                <div className="card-art">
                  <CardArt type={section.art} />
                </div>

                <h3>{section.title}</h3>
                <p>{section.description}</p>
                <span className="card-arrow">→</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="bottom-section" id="noticias">
          <div>
            <span className="eyebrow orange">MANTENTE INFORMADO</span>
            <h2>
              EL ESPÍRITU DEPORTIVO<br />
              SE VIVE EN EL <span>IEM.</span>
            </h2>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

const classroomTopics = {
  primaria: [
    {
      title: '¿Qué es la Educación Física?',
      category: 'Introducción',
      sections: [
        {
          heading: '¿Qué es?',
          text: 'La Educación Física es un área de formación que utiliza el movimiento, los juegos y la actividad corporal para desarrollar las capacidades físicas, motrices, sociales y personales. Nos enseña a conocer nuestro cuerpo, cuidarlo y utilizarlo de manera adecuada.'
        },
        {
          heading: 'Características principales',
          text: 'Es práctica y participativa; desarrolla habilidades de movimiento; incluye juegos, actividades recreativas y deportes; fomenta el respeto, la cooperación y el cuidado del cuerpo.'
        },
        {
          heading: '¿Cómo se desarrolla?',
          text: 'Se trabaja mediante ejercicios, circuitos, juegos individuales y grupales, actividades de coordinación, desplazamientos y prácticas deportivas. Cada actividad permite aprender nuevas formas de movernos y relacionarnos.'
        },
        {
          heading: 'Ejemplos de actividades',
          text: 'Carreras, saltos, juegos de relevos, rondas, circuitos de movimiento, ejercicios de equilibrio y partidos de diferentes deportes.'
        },
        {
          heading: 'Importancia',
          text: 'Ayuda a desarrollar las habilidades motrices, mejorar la coordinación, fortalecer la convivencia, adquirir hábitos saludables y reconocer la importancia de mantenerse activo.'
        }
      ],
      activity: 'Escribe con tus propias palabras qué significa la Educación Física y menciona tres actividades que puedes realizar en una clase.'
    },
    {
      title: 'El calentamiento',
      category: 'Movimiento corporal',
      sections: [
        {
          heading: '¿Qué es?',
          text: 'El calentamiento es una serie de movimientos y ejercicios suaves que se realizan antes de una actividad física. Su finalidad es preparar progresivamente el organismo para el esfuerzo.'
        },
        {
          heading: 'Características principales',
          text: 'Se realiza antes del ejercicio principal, comienza con movimientos suaves, aumenta progresivamente la intensidad e involucra diferentes partes del cuerpo.'
        },
        {
          heading: '¿Cómo se realiza?',
          text: 'Puede comenzar con una caminata o trote suave. Después se realizan movimientos articulares, desplazamientos y ejercicios dinámicos relacionados con la actividad que se va a practicar.'
        },
        {
          heading: 'Tipos de calentamiento',
          text: 'General: prepara el cuerpo mediante movimientos que involucran diferentes grupos musculares. Específico: incluye ejercicios relacionados con el deporte o actividad que se realizará.'
        },
        {
          heading: 'Importancia',
          text: 'Ayuda a preparar los músculos y las articulaciones, mejorar la movilidad y adaptar gradualmente el cuerpo a la actividad física.'
        }
      ],
      activity: 'Diseña un calentamiento con cinco ejercicios diferentes. Escribe qué parte del cuerpo participa en cada uno.'
    },
    {
      title: 'Coordinación y equilibrio',
      category: 'Habilidades motrices',
      sections: [
        {
          heading: '¿Qué son?',
          text: 'La coordinación es la capacidad de organizar los movimientos del cuerpo para realizar una acción de manera controlada. El equilibrio es la capacidad de mantener o recuperar una posición estable.'
        },
        {
          heading: 'Características principales',
          text: 'La coordinación requiere precisión, control y organización de los movimientos. El equilibrio permite mantener la estabilidad tanto estando quietos como durante los desplazamientos.'
        },
        {
          heading: '¿Cómo se desarrollan?',
          text: 'Se pueden practicar mediante juegos de pelota, saltos, cambios de dirección, recorridos con obstáculos, caminatas sobre líneas y actividades que requieren mantener diferentes posiciones.'
        },
        {
          heading: 'Tipos y ejemplos',
          text: 'Coordinación general: participación organizada de varias partes del cuerpo. Coordinación óculo-manual: relación entre la vista y las manos. Coordinación óculo-pédica: relación entre la vista y los pies. El equilibrio puede ser estático, cuando permanecemos quietos, o dinámico, cuando estamos en movimiento.'
        },
        {
          heading: 'Importancia',
          text: 'Estas habilidades permiten realizar movimientos más seguros y precisos. También ayudan a participar en juegos, deportes y actividades cotidianas.'
        }
      ],
      activity: 'Escribe dos ejemplos de coordinación y dos de equilibrio. Explica cuál de estas habilidades utilizas al montar bicicleta.'
    },
    {
      title: 'Juegos tradicionales',
      category: 'Recreación',
      sections: [
        {
          heading: '¿Qué son?',
          text: 'Los juegos tradicionales son actividades recreativas que se transmiten de generación en generación. Forman parte de la cultura de las comunidades y permiten compartir experiencias mediante el juego.'
        },
        {
          heading: 'Características principales',
          text: 'Generalmente tienen reglas sencillas, pueden practicarse en espacios abiertos o cerrados, favorecen la participación y suelen transmitirse mediante la familia y la comunidad.'
        },
        {
          heading: '¿Cómo se practican?',
          text: 'Los participantes acuerdan las reglas, organizan los turnos y desarrollan el juego respetando a los demás. Algunos requieren equipos, mientras que otros se realizan individualmente o en grupos.'
        },
        {
          heading: 'Ejemplos de juegos',
          text: 'La lleva, el escondite, la rayuela, el salto de cuerda, las escondidas, las rondas infantiles y las carreras de sacos.'
        },
        {
          heading: 'Importancia',
          text: 'Conservan las tradiciones culturales, promueven la integración, estimulan la creatividad y permiten desarrollar habilidades como la coordinación, la agilidad y la cooperación.'
        }
      ],
      activity: 'Pregunta a una persona adulta cuáles eran sus juegos favoritos durante la infancia. Escribe cómo se juega uno de ellos y cuáles son sus reglas.'
    },
    {
      title: 'Hábitos saludables',
      category: 'Salud y bienestar',
      sections: [
        {
          heading: '¿Qué son?',
          text: 'Los hábitos saludables son comportamientos que incorporamos a nuestra vida cotidiana y que contribuyen al bienestar físico, mental y social.'
        },
        {
          heading: 'Características principales',
          text: 'Se practican regularmente, ayudan a cuidar el organismo, favorecen el bienestar y requieren constancia y responsabilidad.'
        },
        {
          heading: '¿Cuáles son?',
          text: 'Mantener una alimentación variada, tomar suficiente agua, dormir adecuadamente, realizar actividad física, cuidar la higiene personal y dedicar tiempo al descanso y la recreación.'
        },
        {
          heading: 'Ejemplos en la vida diaria',
          text: 'Lavarse las manos, consumir alimentos variados, caminar, jugar al aire libre, mantener una buena higiene después de hacer ejercicio y establecer horarios de descanso.'
        },
        {
          heading: 'Importancia',
          text: 'Los hábitos saludables contribuyen al funcionamiento adecuado del cuerpo, favorecen la concentración, ayudan a prevenir problemas de salud y mejoran la calidad de vida.'
        }
      ],
      activity: 'Elabora una lista de cinco hábitos saludables que practicas o puedes incorporar a tu vida cotidiana. Explica por qué son importantes.'
    }
  ],

  secundaria: [
    {
      title: 'Capacidades físicas condicionales',
      category: 'Condición física',
      sections: [
        {
          heading: '¿Qué son?',
          text: 'Son capacidades físicas relacionadas con la posibilidad de realizar esfuerzos y movimientos. Dependen principalmente de los sistemas muscular, cardiovascular y energético del organismo.'
        },
        {
          heading: 'Fuerza',
          text: 'Es la capacidad de los músculos para generar tensión y vencer, sostener o contrarrestar una resistencia. Se utiliza al empujar, levantar, saltar o sostener objetos.'
        },
        {
          heading: 'Resistencia',
          text: 'Es la capacidad de mantener un esfuerzo durante un periodo de tiempo y retrasar la aparición de la fatiga. Se manifiesta en actividades como correr, nadar o montar bicicleta.'
        },
        {
          heading: 'Velocidad y flexibilidad',
          text: 'La velocidad permite realizar movimientos o desplazamientos en el menor tiempo posible. La flexibilidad es la capacidad de las articulaciones y los músculos para realizar movimientos con amplitud.'
        },
        {
          heading: 'Importancia y ejemplos',
          text: 'Estas capacidades intervienen en actividades cotidianas y deportivas. Se desarrollan mediante ejercicios apropiados, como carreras, saltos, movimientos de movilidad articular y ejercicios de fuerza adaptados a cada persona.'
        }
      ],
      activity: 'Explica qué son la fuerza, la resistencia, la velocidad y la flexibilidad. Escribe dos ejemplos deportivos de cada capacidad.'
    },
    {
      title: 'Capacidades coordinativas',
      category: 'Habilidades motrices',
      sections: [
        {
          heading: '¿Qué son?',
          text: 'Son capacidades que permiten organizar, controlar y adaptar los movimientos del cuerpo de acuerdo con las condiciones de una actividad. Participan el sistema nervioso, los sentidos y los músculos.'
        },
        {
          heading: 'Características principales',
          text: 'Permiten responder a diferentes situaciones, ajustar los movimientos, mantener el control corporal y realizar acciones con precisión.'
        },
        {
          heading: 'Principales capacidades',
          text: 'Orientación: reconocer la posición del cuerpo en el espacio. Equilibrio: mantener la estabilidad. Ritmo: organizar los movimientos en el tiempo. Reacción: responder ante un estímulo. Diferenciación: controlar la precisión de los movimientos. Adaptación: modificar los movimientos ante situaciones cambiantes.'
        },
        {
          heading: '¿Cómo se desarrollan?',
          text: 'Mediante circuitos, juegos con balones, ejercicios de desplazamiento, cambios de dirección, actividades rítmicas y prácticas deportivas que requieren responder a diferentes estímulos.'
        },
        {
          heading: 'Importancia',
          text: 'Facilitan el aprendizaje de habilidades deportivas, mejoran el control corporal y permiten responder de manera adecuada a diferentes situaciones de movimiento.'
        }
      ],
      activity: 'Escoge tres deportes e identifica qué capacidades coordinativas se utilizan en cada uno. Explica tu respuesta.'
    },
    {
      title: 'Calentamiento y vuelta a la calma',
      category: 'Preparación física',
      sections: [
        {
          heading: '¿Qué es el calentamiento?',
          text: 'Es la preparación progresiva del organismo antes de realizar una actividad física de mayor intensidad. Permite adaptar el cuerpo al esfuerzo que se aproxima.'
        },
        {
          heading: 'Fases del calentamiento',
          text: 'Puede incluir una fase inicial de actividad suave, movimientos de movilidad articular, ejercicios dinámicos y actividades específicas relacionadas con el deporte que se va a practicar.'
        },
        {
          heading: '¿Qué es la vuelta a la calma?',
          text: 'Es la fase posterior al ejercicio en la que se disminuye gradualmente la intensidad de la actividad para facilitar la recuperación del organismo.'
        },
        {
          heading: '¿Cómo se realiza?',
          text: 'Se puede comenzar con una caminata suave, continuar con ejercicios de respiración y finalizar con movimientos suaves de movilidad y estiramientos cómodos, sin forzar el cuerpo.'
        },
        {
          heading: 'Importancia',
          text: 'Ambas fases ayudan a organizar una sesión de actividad física. El calentamiento prepara para el esfuerzo y la vuelta a la calma permite finalizar la actividad de forma progresiva.'
        }
      ],
      activity: 'Diseña una sesión de Educación Física que incluya calentamiento, actividad principal y vuelta a la calma. Describe qué harías en cada fase.'
    },
    {
      title: 'Actividad física y salud',
      category: 'Salud y bienestar',
      sections: [
        {
          heading: '¿Qué es la actividad física?',
          text: 'Es cualquier movimiento corporal producido por los músculos que requiere gasto de energía. Incluye actividades deportivas, recreativas, domésticas y desplazamientos cotidianos.'
        },
        {
          heading: 'Características principales',
          text: 'Puede realizarse de distintas maneras, en diferentes espacios y con diversas intensidades. Debe adaptarse a las condiciones, capacidades y necesidades de cada persona.'
        },
        {
          heading: 'Tipos de actividad física',
          text: 'Actividad aeróbica: caminar, bailar o montar bicicleta. Actividades de fortalecimiento muscular: ejercicios adaptados que trabajan los músculos. Actividades de movilidad: movimientos que ayudan a conservar la amplitud articular.'
        },
        {
          heading: 'Beneficios para la salud',
          text: 'Contribuye al funcionamiento cardiovascular, fortalece músculos y huesos, favorece el bienestar emocional, ayuda a mejorar el sueño y permite desarrollar habilidades físicas.'
        },
        {
          heading: 'Actividad física en la vida cotidiana',
          text: 'Caminar para desplazarse, bailar, practicar un deporte, jugar al aire libre, montar bicicleta y participar en actividades recreativas son formas de mantenerse en movimiento.'
        }
      ],
      activity: 'Explica la diferencia entre actividad física, ejercicio físico y deporte. Escribe tres ejemplos de cada uno.'
    },
    {
      title: 'Fundamentos deportivos',
      category: 'Deportes',
      sections: [
        {
          heading: '¿Qué son?',
          text: 'Son las habilidades técnicas básicas que permiten ejecutar correctamente las acciones propias de una disciplina deportiva. Constituyen una base para aprender y participar en diferentes deportes.'
        },
        {
          heading: 'Fundamentos técnicos',
          text: 'Son movimientos específicos que se utilizan durante el juego. Su ejecución requiere práctica, coordinación, control corporal y conocimiento de las reglas.'
        },
        {
          heading: 'Ejemplos en diferentes deportes',
          text: 'Voleibol: saque, recepción, voleo y remate. Fútbol: pase, conducción, recepción y remate. Baloncesto: drible, pase, lanzamiento y rebote. Balonmano: pase, bote, recepción y lanzamiento.'
        },
        {
          heading: 'Fundamentos tácticos',
          text: 'Son decisiones y estrategias que permiten organizar la participación durante el juego. Incluyen ocupar espacios, apoyar a los compañeros, defender, atacar y colaborar para alcanzar un objetivo colectivo.'
        },
        {
          heading: 'Importancia',
          text: 'Permiten mejorar la ejecución de las acciones deportivas, comprender el funcionamiento de los juegos y participar de forma más organizada y efectiva.'
        }
      ],
      activity: 'Selecciona un deporte, explica cinco fundamentos técnicos y describe una situación en la que utilizarías cada uno.'
    },
    {
      title: 'Deporte, convivencia y juego limpio',
      category: 'Formación en valores',
      sections: [
        {
          heading: '¿Qué es el juego limpio?',
          text: 'Es una forma de participar en actividades deportivas respetando las reglas, los compañeros, los adversarios, los árbitros y las decisiones que se toman durante el juego.'
        },
        {
          heading: 'Características principales',
          text: 'Se basa en el respeto, la honestidad, la responsabilidad, la solidaridad, la cooperación y la aceptación de los resultados.'
        },
        {
          heading: '¿Cómo se demuestra?',
          text: 'Cumpliendo las reglas, evitando las trampas, aceptando las decisiones arbitrales, ayudando a los compañeros, reconociendo los logros de los demás y resolviendo los desacuerdos mediante el diálogo.'
        },
        {
          heading: 'Convivencia en el deporte',
          text: 'La convivencia consiste en compartir espacios y actividades de manera respetuosa. En el deporte se desarrolla cuando las personas colaboran, escuchan diferentes opiniones y reconocen que todos cumplen un papel importante.'
        },
        {
          heading: 'Importancia',
          text: 'El deporte es una oportunidad para aprender a trabajar en equipo, manejar desacuerdos, respetar las diferencias y construir relaciones positivas dentro y fuera del campo de juego.'
        }
      ],
      activity: 'Describe una situación deportiva en la que se demuestre el juego limpio. Explica qué valores aparecen y por qué son importantes.'
    }
  ]
}

function ClassroomContent() {
  const [level, setLevel] = useState('')
  const [selectedTopic, setSelectedTopic] = useState(null)

  const topics = level ? classroomTopics[level] : []

  function returnToLevels() {
    setLevel('')
    setSelectedTopic(null)
  }

  function returnToTopics() {
    setSelectedTopic(null)
  }

  return (
    <section className="classroom-content">
      {!level && (
        <>
          <div className="classroom-welcome">
            <span className="classroom-eyebrow">
              APRENDE · EXPLORA · PRACTICA
            </span>
            <h2>Bienvenido a nuestra aula</h2>
            <p>
              Un espacio para aprender, descubrir y fortalecer tus
              conocimientos sobre el cuerpo, el movimiento y el deporte.
              Selecciona tu nivel para comenzar.
            </p>
          </div>

          <div className="classroom-levels">
            <button
              className="classroom-level-card primary-level"
              onClick={() => setLevel('primaria')}
            >
              <span className="classroom-level-icon">🌱</span>
              <span className="classroom-level-label">NIVEL EDUCATIVO</span>
              <h3>Primaria</h3>
              <p>
                Aprende mediante el movimiento, los juegos y el
                descubrimiento de tu cuerpo.
              </p>
              <span className="classroom-enter">
                EXPLORAR TEMAS →
              </span>
            </button>

            <button
              className="classroom-level-card secondary-level"
              onClick={() => setLevel('secundaria')}
            >
              <span className="classroom-level-icon">🏅</span>
              <span className="classroom-level-label">NIVEL EDUCATIVO</span>
              <h3>Secundaria</h3>
              <p>
                Profundiza en las capacidades físicas, la salud y
                los fundamentos del deporte.
              </p>
              <span className="classroom-enter">
                EXPLORAR TEMAS →
              </span>
            </button>
          </div>
        </>
      )}

      {level && !selectedTopic && (
        <>
          <button
            className="classroom-back"
            onClick={returnToLevels}
          >
            ← VOLVER A LOS NIVELES
          </button>

         

          <div className="classroom-topics">
            {topics.map((topic, index) => (
  <button
    className={`classroom-topic-card ${level}-topic-${index + 1}`}
    key={topic.title}
    onClick={() => setSelectedTopic(topic)}
  >
                <span className="classroom-topic-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="classroom-topic-category">
                  {topic.category}
                </span>

                <h3>{topic.title}</h3>
                <p>{topic.description}</p>

                <span className="classroom-enter">
                  ABRIR FOLLETO →
                </span>
              </button>
            ))}
          </div>
        </>
      )}

{selectedTopic && (
  <>
    <button
      className="classroom-back"
      onClick={returnToTopics}
    >
      ← VOLVER A LOS TEMAS
    </button>

    <article className="classroom-booklet">
      <div className="booklet-cover">
        <span className="classroom-eyebrow">
          INSTITUCIÓN EDUCATIVA MANZANARES
        </span>

        <span className="booklet-category">
          {selectedTopic.category}
        </span>

        <h2>{selectedTopic.title}</h2>
        <p>AULA DE APRENDIZAJE · EDUCACIÓN FÍSICA</p>
      </div>

      <div className="booklet-body">
        <span className="classroom-eyebrow">
          MATERIAL DE APRENDIZAJE
        </span>

        <h3>Exploremos el tema</h3>

        <div className="topic-information">
          {selectedTopic.sections.map((section, index) => (
            <section className="topic-info-section" key={index}>
              <span className="topic-info-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div>
                <h3>{section.heading}</h3>
                <p>{section.text}</p>
              </div>
            </section>
          ))}
        </div>

      </div>
   </article>
  </>
)}
    </section>
  )
}


const recuerdosGroups = [
  {
    id: 'primaria',
    title: 'Primaria',
    subtitle: 'Actividades, aprendizajes y momentos compartidos durante esta etapa.',
    folder: 'primaria',
    filePrefix: 'primaria',
    count: 9,
  },
  {
    id: 'secundaria',
    title: 'Secundaria',
    subtitle: 'Recuerdos de las experiencias y actividades de nuestra comunidad estudiantil.',
    folder: 'secundaria',
    filePrefix: 'secundaria',
    count: 15,
  },
  {
    id: 'interclases-primaria',
    title: 'Interclases Primaria',
    subtitle: 'Los primeros encuentros, la alegría de participar y el trabajo en equipo.',
    folder: 'interclases-primaria',
    filePrefix: 'interclases-primaria',
    count: 7,
  },
  {
    id: 'interclases-secundaria',
    title: 'Interclases Secundaria',
    subtitle: 'Competencia, compañerismo y momentos que hacen parte de nuestra historia.',
    folder: 'interclases-secundaria',
    filePrefix: 'interclases-secundaria',
    count: 24,
  },
]

function RecuerdosGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const galleryRefs = useRef({})

  const photosByGroup = Object.fromEntries(
    recuerdosGroups.map((group) => [
      group.id,
      Array.from({ length: group.count }, (_, index) => {
        const number = index + 1
        return {
          src: `/recuerdos/${group.folder}/${group.filePrefix}-${number}.jpeg`,
          alt: `Recuerdo de ${group.title} ${number}`,
          caption: `${group.title} · ${String(number).padStart(2, '0')}`,
        }
      }),
    ]),
  )

  const moveGallery = (groupId, direction) => {
    const gallery = galleryRefs.current[groupId]
    if (!gallery) return

    const distance = Math.max(gallery.clientWidth * 0.78, 240)
    gallery.scrollBy({ left: direction * distance, behavior: 'smooth' })
  }

  useEffect(() => {
    if (!selectedPhoto) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedPhoto(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPhoto])

  return (
    <section className="recuerdos-content" aria-label="Galerías de recuerdos deportivos">
      <div className="recuerdos-heading">
        <span className="recuerdos-eyebrow">NUESTRA HISTORIA DEPORTIVA</span>
        <h2>Momentos que <span>nos unen.</span></h2>
        <p>
          Recorre los recuerdos de Primaria, Secundaria y nuestras jornadas
          de Interclases. Cada fotografía hace parte de la historia de nuestra institución.
        </p>
      </div>

      {recuerdosGroups.map((group, groupIndex) => (
        <section className="recuerdos-gallery-section" key={group.id}>
          <div className="recuerdos-gallery-heading">
            <div>
              <span className="recuerdos-gallery-kicker">
                GALERÍA {String(groupIndex + 1).padStart(2, '0')}
              </span>
              <h3>{group.title}</h3>
              <p>{group.subtitle}</p>
            </div>
            <div className="recuerdos-controls">
              <button
                type="button"
                className="recuerdos-arrow"
                onClick={() => moveGallery(group.id, -1)}
                aria-label={`Desplazar ${group.title} hacia la izquierda`}
              >
                ‹
              </button>
              <button
                type="button"
                className="recuerdos-arrow"
                onClick={() => moveGallery(group.id, 1)}
                aria-label={`Desplazar ${group.title} hacia la derecha`}
              >
                ›
              </button>
            </div>
          </div>

          <div
            className="recuerdos-track"
            ref={(element) => {
              galleryRefs.current[group.id] = element
            }}
            aria-label={`Fotografías de ${group.title}`}
          >
            {photosByGroup[group.id].map((photo, index) => (
              <button
                type="button"
                className="recuerdos-photo"
                key={photo.src}
                onClick={() => setSelectedPhoto({ ...photo, groupTitle: group.title })}
                aria-label={`Ampliar fotografía ${index + 1} de ${group.title}`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <span className="recuerdos-photo-overlay">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>Ver fotografía</strong>
                  <span className="recuerdos-zoom" aria-hidden="true">↗</span>
                </span>
              </button>
            ))}
          </div>
          <p className="recuerdos-swipe-hint">
            Desliza para ver más fotografías <span aria-hidden="true">→</span>
          </p>
        </section>
      ))}

      {selectedPhoto && (
        <div
          className="recuerdos-lightbox"
          role="presentation"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="recuerdos-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label={`Fotografía ampliada: ${selectedPhoto.groupTitle}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="recuerdos-lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Cerrar fotografía"
            >
              ×
            </button>
            <img src={selectedPhoto.src} alt={selectedPhoto.alt} />
            <div className="recuerdos-lightbox-caption">
              <span>{selectedPhoto.groupTitle}</span>
              <strong>{selectedPhoto.caption}</strong>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}


function SectionPage({ section }) {
  const isSports = section.path === '/deportes'
  const isIdentity = section.path === '/identidad'
  const isAula = section.path === '/aula'
  const isRecuerdos = section.path === '/recuerdos'

  return (
    <div className="app">
      <Header />

      <main className="inner-page">
        <Link className="back-link" to="/">
          ← VOLVER AL INICIO
        </Link>

        {!isAula && (
          <div className="page-intro">
            <div className="page-art">
              <CardArt type={section.art} />
            </div>

            <span className="eyebrow">
              INSTITUCIÓN EDUCATIVA MANZANARES
            </span>

            <h1>{section.title}</h1>
            <p>{section.description}</p>
          </div>
        )}

        {isSports && <SportsContent />}

        {isAula && <ClassroomContent />}

        {isRecuerdos && <RecuerdosGallery />}

        {isIdentity && (
          <section className="institution-content">
            <article className="institution-card">
              <span className="content-number">01</span>
              <span className="eyebrow">NUESTRO PROPÓSITO</span>

              <h2>Misión institucional</h2>

              <p>{institutionalInfo.mission}</p>

              <ul>
                {institutionalInfo.missionPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </article>

            <article className="institution-card vision-card">
              <span className="content-number">02</span>
              <span className="eyebrow">HACIA DÓNDE VAMOS</span>

              <h2>Visión institucional</h2>

              <p>{institutionalInfo.vision}</p>
            </article>
          </section>
        )}

        {!isSports && !isIdentity && !isAula && !isRecuerdos && (
          <div className="page-placeholder">
            <h2>ESTA SECCIÓN ESTÁ EN CONSTRUCCIÓN</h2>
            <p>
              Pronto encontrarás aquí toda la información de{' '}
              {section.title.toLowerCase()}.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}


function NotFound() {
  return (
    <div className="app">
      <Header />

      <main className="inner-page">
        <h1>PÁGINA NO ENCONTRADA</h1>
        <p>La sección que buscas no existe.</p>

        <Link className="back-link" to="/">
          ← VOLVER AL INICIO
        </Link>
      </main>

      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {sections.map((section) => (
          <Route
            key={section.path}
            path={section.path}
            element={<SectionPage section={section} />}
          />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App