export function InfoSection() {
  return (
    <section className="info" id="como-funciona" aria-label="Cómo funciona">
      <div className="info__block">
        <h2>¿Cómo funciona la red mesh?</h2>
        <p>
          Una <strong>red mesh</strong> (malla) conecta dispositivos entre sí
          de forma que cada uno puede recibir y, a la vez, retransmitir la
          señal. En lugar de depender de una única antena, la conexión se
          reparte de teléfono en teléfono, ampliando el alcance mucho más allá
          del punto original.
        </p>
        <div className="steps">
          <article className="step">
            <span className="step__num">1</span>
            <h3>El punto Starlink</h3>
            <p>
              Una antena Starlink ofrece internet satelital incluso cuando la
              red terrestre está caída. Es la <em>fuente</em> de la red.
            </p>
          </article>
          <article className="step">
            <span className="step__num">2</span>
            <h3>Hotspot que comparte</h3>
            <p>
              Un teléfono cercano se conecta al Starlink y activa su{' '}
              <strong>zona wifi (hotspot)</strong> para compartir esa conexión
              con los teléfonos a su alrededor.
            </p>
          </article>
          <article className="step">
            <span className="step__num">3</span>
            <h3>Salto a salto</h3>
            <p>
              Cada teléfono que recibe señal vuelve a compartirla. Así la
              conexión <strong>salta</strong> de un dispositivo a otro y llega a
              zonas lejanas del punto Starlink.
            </p>
          </article>
          <article className="step">
            <span className="step__num">4</span>
            <h3>Cobertura comunitaria</h3>
            <p>
              Cuantos más teléfonos participan, mayor es el área cubierta. La
              señal se debilita con cada salto, pero permite mantener
              comunicación básica en una emergencia.
            </p>
          </article>
        </div>
      </div>

      <div className="info__block info__block--guide">
        <h2>Cómo unir tu teléfono a la red</h2>
        <p>
          Durante un desastre natural, sigue estos pasos para ayudar a extender
          la conexión en tu comunidad:
        </p>
        <ol className="guide-list">
          <li>
            <strong>Conéctate a la red más cercana.</strong> Busca en tu wifi una
            red de la red mesh comunitaria (por ejemplo «LaGuaira-Mesh») o el
            hotspot de un vecino ya conectado.
          </li>
          <li>
            <strong>Activa tu propio punto de acceso.</strong> En Android: Ajustes
            → Conexiones → Zona wifi portátil. En iPhone: Ajustes → Compartir
            internet. Usa un nombre claro y la misma contraseña acordada por la
            comunidad.
          </li>
          <li>
            <strong>Mantén el teléfono visible y con batería.</strong> Colócalo en
            alto, cerca de una ventana o punto elevado, y conéctalo a una batería
            externa o panel solar si es posible.
          </li>
          <li>
            <strong>Comparte solo lo necesario.</strong> Prioriza mensajes de
            texto, mapas y llamadas de emergencia para que la red alcance a más
            personas.
          </li>
        </ol>
        <div className="callout">
          <strong>Consejo de emergencia:</strong> coordina con tus vecinos para
          colocar teléfonos «repetidores» en puntos intermedios. Cada teléfono
          extra es un nuevo salto que acerca la conexión a quien más la necesita.
        </div>
      </div>

      <div className="info__block">
        <h2>Sobre esta demostración</h2>
        <p>
          Esta aplicación web es una <strong>simulación visual e interactiva</strong>{' '}
          del concepto. Puedes añadir o quitar teléfonos, moverlos y ajustar el
          alcance del hotspot para entender cómo cambia la cobertura y cuántos
          saltos necesita la señal para llegar a cada punto. El objetivo es
          explicar la idea de forma sencilla a comunidades y equipos de respuesta.
        </p>
      </div>
    </section>
  )
}
