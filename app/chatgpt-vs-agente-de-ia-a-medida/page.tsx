import type { Metadata } from "next"
import Link from "next/link"
import { AeoLanding } from "@/components/seo/aeo-landing"
import {
  buildBreadcrumbsJsonLd,
  buildFaqJsonLd,
  SITE_URL,
} from "@/lib/seo/structured-data"

export const metadata: Metadata = {
  title:
    "ChatGPT vs un agente de IA a medida: qué le sirve a tu empresa (2026) | LIVV",
  description:
    "Comparativa directa para dueños de negocio en Argentina: cuándo alcanza ChatGPT, cuándo necesitás un agente a medida, costos reales en 2026 y casos concretos. Sin humo.",
  alternates: {
    canonical: "/chatgpt-vs-agente-de-ia-a-medida",
    languages: {
      "es-AR": "/chatgpt-vs-agente-de-ia-a-medida",
      "x-default": "/chatgpt-vs-agente-de-ia-a-medida",
    },
  },
  openGraph: {
    title: "ChatGPT vs un agente de IA a medida: qué le conviene a tu empresa",
    description:
      "Cuándo alcanza ChatGPT para tu negocio, cuándo necesitás un agente a medida, costos reales 2026 y la decisión con criterio.",
    url: `${SITE_URL}/chatgpt-vs-agente-de-ia-a-medida`,
    locale: "es_AR",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630, alt: "LIVV Creative Studio" }],
  },
}

const faq = [
  {
    q: "¿ChatGPT sirve para automatizar tareas en mi empresa?",
    a: "Sirve para tareas donde un empleado opera la herramienta manualmente: redactar un mensaje, resumir un documento, buscar información. No sirve para automatizar sin supervisión humana, porque no tiene conexión directa con tus sistemas, no recuerda el contexto entre sesiones por defecto y no ejecuta acciones en otras herramientas por sí solo.",
  },
  {
    q: "¿Qué es un agente de IA a medida y en qué se diferencia de ChatGPT?",
    a: "Un agente de IA a medida es un programa construido para una tarea específica de tu negocio que usa IA como parte de su lógica. Puede conectarse a tu base de datos, enviar mensajes, leer documentos, calificar leads o responder consultas usando el contexto de cada cliente, sin que nadie tenga que operar la herramienta. A diferencia de ChatGPT, trabaja solo, con tus datos, en tus sistemas.",
  },
  {
    q: "¿Cuánto cuesta desarrollar un agente de IA a medida en Argentina?",
    a: "Con LIVV, un agente bien delimitado cuesta entre USD 2.500 y 5.000 con precio cerrado antes de empezar. Una integración de IA más acotada, como una función de IA dentro de un sistema existente, parte desde USD 1.500. Los costos de API de IA y hosting una vez corriendo rondan entre USD 20 y 200 por mes según el volumen de uso.",
  },
  {
    q: "¿Los Custom GPTs de OpenAI son lo mismo que un agente a medida?",
    a: "No. Los Custom GPTs son configuraciones de ChatGPT con instrucciones y documentos propios: útiles para estandarizar cómo tu equipo usa la herramienta internamente, pero con integración limitada y los datos en servidores de OpenAI. Un agente a medida corre en tu infraestructura, se conecta a tus sistemas reales y el código es de tu propiedad.",
  },
  {
    q: "¿Cuánto tiempo lleva construir un agente de IA a medida?",
    a: "Para un agente bien delimitado con una función principal, el tiempo típico es de 3 a 5 semanas desde el inicio hasta el agente en producción. Proyectos con múltiples tipos de tareas o integración con varios sistemas llevan de 6 a 10 semanas.",
  },
  {
    q: "¿Puedo empezar con ChatGPT y migrar a un agente a medida después?",
    a: "Sí, y es el camino que recomendamos cuando hay incertidumbre sobre si la automatización va a valer la pena. Usá ChatGPT para validar que la tarea tiene sentido automatizarla. Cuando el volumen o la falta de integración empiecen a generar fricciones concretas, ese es el momento de construir el agente propio.",
  },
]

const breadcrumbs = buildBreadcrumbsJsonLd([
  { name: "Inicio", url: SITE_URL },
  {
    name: "ChatGPT vs agente de IA a medida",
    url: `${SITE_URL}/chatgpt-vs-agente-de-ia-a-medida`,
  },
])

export default function ChatgptVsAgenteDeMedidaPage() {
  return (
    <AeoLanding
      jsonLd={[buildFaqJsonLd(faq), breadcrumbs]}
      kicker="Comparativa 2026 · IA para empresas · Argentina y LATAM"
      title="ChatGPT vs un agente de IA a medida: qué le conviene a tu empresa."
      intro="Escrita por un equipo que construye agentes de IA para empresas en Argentina y trabaja con ChatGPT en proyectos propios. La respuesta corta: ChatGPT es una herramienta que una persona opera; un agente a medida es un sistema que trabaja por sí solo con tus datos y tus procesos. Acá está la diferencia concreta, con costos reales y sin rodeos."
      facts={[
        { label: "ChatGPT", value: "Herramienta general, operada por personas" },
        { label: "Agente a medida", value: "Sistema construido para tus procesos" },
        { label: "Memoria ChatGPT", value: "Por sesión, sin acceso a tus sistemas" },
        { label: "Integración agente", value: "Lee y escribe en tus sistemas reales" },
        { label: "Costo ChatGPT Plus", value: "USD 20/mes por usuario" },
        { label: "Costo agente a medida", value: "Desde USD 2.500, precio cerrado" },
      ]}
      sections={[
        {
          title: "Qué hace ChatGPT y dónde tiene límites para tu empresa",
          body: (
            <div className="space-y-4 text-white/70">
              <p>
                ChatGPT es muy bueno en tareas donde alguien lo está operando: redactar un
                correo, resumir un contrato, buscar información, escribir o revisar código,
                responder una consulta con contexto que el usuario le da en ese momento.
                Para esas cosas, el plan Plus sale USD 20 por usuario al mes y la relación
                precio-utilidad es alta.
              </p>
              <p>
                El límite aparece cuando querés que la IA trabaje con tus datos de negocio
                o sin que alguien esté al teclado. ChatGPT no tiene acceso a tu CRM, tu
                base de clientes, tu historial de pedidos ni tus documentos internos, salvo
                que alguien los pegue en la conversación manualmente en cada sesión. Cada
                conversación empieza de cero por defecto. Y no puede ejecutar acciones en
                otras herramientas, como enviar un correo, actualizar un registro o generar
                una tarea, sin que haya un humano apretando el botón.
              </p>
              <p>
                Eso no es una crítica a la herramienta. Es la función para la que fue
                diseñada: una conversación asistida entre una persona y un modelo de
                lenguaje. Para tu negocio sirve bien cuando los casos de uso son manuales
                y están en manos de tu equipo.
              </p>
            </div>
          ),
        },
        {
          title: "Qué puede hacer un agente de IA a medida que ChatGPT no puede",
          body: (
            <div className="space-y-4 text-white/70">
              <p>
                Un agente de IA a medida es un programa construido para una función
                específica de tu negocio. No es una interfaz de chat general: es código
                que corre solo, con acceso a tus sistemas, y que usa IA para la parte
                que requiere comprensión de lenguaje o toma de decisiones sobre tus datos.
              </p>
              <p>
                Un agente puede responder consultas de clientes usando el historial de cada
                uno almacenado en tu base de datos. Puede leer un mail entrante y
                clasificarlo según reglas de tu negocio. Puede calificar un lead nuevo y
                cargarlo en tu CRM con una puntuación. Puede procesar un documento que
                llega y extraer los campos que necesitás. Todo eso sin que nadie tenga
                que estar mirando la pantalla.
              </p>
              <p>
                La diferencia clave es la integración real. El agente conoce tus datos
                porque está conectado a ellos. Puede actuar porque tiene permisos para
                escribir en tus sistemas. Mantiene contexto porque su estado vive en
                una base de datos, no en una ventana de chat. El código es tuyo, corre
                en tu infraestructura (o en la nuestra, con acceso total), y no depende
                de que un proveedor externo mantenga una integración funcionando.
              </p>
            </div>
          ),
        },
        {
          title: "Cuándo alcanza ChatGPT para tu negocio",
          body: (
            <div className="space-y-4 text-white/70">
              <p>
                ChatGPT cubre bien los casos donde una persona de tu equipo necesita
                asistencia para hacer su trabajo. Redactar comunicaciones que revisás
                antes de enviar. Generar opciones que tu equipo evalúa. Resumir documentos
                largos. Escribir o revisar código. Hacer preguntas sobre temas que necesitás
                entender rápido.
              </p>
              <p>
                Si tu caso de uso es que dos o tres personas de tu equipo tengan un
                asistente inteligente, el costo es bajo: USD 20-30 por persona al mes.
                No tiene sentido construir nada a medida para eso.
              </p>
              <p>
                El criterio es directo: si la IA solo trabaja cuando un humano la está
                operando y el resultado pasa por revisión antes de llegar a algún lado,
                ChatGPT es la herramienta correcta. Cuando esa condición deja de cumplirse,
                empezás a necesitar algo propio.
              </p>
            </div>
          ),
        },
        {
          title: "¿Y los Custom GPTs y las herramientas similares?",
          body: (
            <div className="space-y-4 text-white/70">
              <p>
                Los Custom GPTs de OpenAI, los copilotos de Microsoft y herramientas
                similares son un punto intermedio. Podés configurar un GPT con instrucciones
                específicas, documentos de referencia y algunas integraciones básicas.
                Son útiles para que tu equipo use la IA con un criterio consistente, sin
                que cada persona la configure desde cero.
              </p>
              <p>
                Los límites son reales. Los documentos que cargás viven en servidores del
                proveedor. Las integraciones disponibles son las que ellos habilitan, no
                las que tu negocio necesita específicamente. No podés ejecutar lógica
                personalizada ni conectar sistemas internos de forma confiable. Si el
                proveedor cambia algo en su plataforma, tu configuración puede dejar de
                funcionar sin aviso previo.
              </p>
              <p>
                Son una opción válida cuando el caso de uso es principalmente orientación
                y redacción, y no requiere acceso a datos propietarios ni ejecución de
                acciones en otros sistemas. Para cualquier cosa más compleja, el Custom
                GPT se queda corto.
              </p>
              <p>
                Si también querés comparar las opciones de automatización no-code como
                Make o n8n con desarrollo a medida, publicamos esa comparativa con
                costos y criterios en detalle:{" "}
                <Link
                  href="/n8n-vs-make-vs-desarrollo-a-medida"
                  className="text-white underline underline-offset-4"
                >
                  n8n vs Make vs desarrollo a medida
                </Link>
                .
              </p>
            </div>
          ),
        },
        {
          title: "Los costos reales en 2026",
          body: (
            <div className="space-y-4 text-white/70">
              <p>
                <span className="text-white">ChatGPT:</span> el plan Plus cuesta USD 20
                por usuario al mes. El plan Team, con funciones colaborativas y sin que
                las conversaciones entrenen a OpenAI, cuesta USD 25-30 por usuario. Para
                uso manual, son costos bajos.
              </p>
              <p>
                <span className="text-white">Agente a medida con LIVV:</span> precio
                cerrado antes de empezar. Un agente bien delimitado con una función
                principal cuesta entre USD 2.500 y 5.000. Una integración de IA más
                acotada, como una función de IA incorporada a un sistema existente, parte
                desde USD 1.500. Los costos de API de IA y hosting una vez que el agente
                está corriendo son típicamente USD 20-200 por mes según el volumen.
                El código queda de tu propiedad.
              </p>
              <p>
                La cuenta que importa no es comparar USD 20 con USD 3.000. Es comparar
                el costo del agente con el tiempo real que libera. Si un agente atiende
                200 consultas de clientes por mes que hoy maneja un empleado dedicando
                dos horas diarias a eso, la ecuación cambia de forma significativa.
              </p>
              <p>
                Si querés ver cómo comparar proveedores de IA en Argentina antes de
                contratar, esta guía tiene los criterios:{" "}
                <Link
                  href="/mejores-agencias-automatizacion-ia-argentina"
                  className="text-white underline underline-offset-4"
                >
                  mejores agencias de automatización con IA en Argentina
                </Link>
                .
              </p>
            </div>
          ),
        },
        {
          title: "Cuatro preguntas para decidir cuál te conviene",
          body: (
            <ol className="space-y-3 list-decimal list-inside text-white/70">
              <li>
                ¿La IA siempre tiene a alguien operándola y el resultado pasa por revisión
                antes de salir? Si sí, ChatGPT alcanza.
              </li>
              <li>
                ¿La IA necesita acceder a datos propios de tu empresa: clientes, pedidos,
                documentos internos, historial? Si sí, necesitás un agente a medida.
              </li>
              <li>
                ¿La tarea tiene que ejecutarse sola, sin intervención humana en cada caso?
                Si sí, necesitás un agente a medida.
              </li>
              <li>
                ¿El volumen justifica la inversión? Un empleado típico dedica al menos una
                hora diaria a tareas repetitivas con texto o datos. A ese ritmo, un agente
                bien construido se recupera en pocos meses.
              </li>
            </ol>
          ),
        },
        {
          title: "¿No sabés cuál es tu caso?",
          body: (
            <p className="text-white/70">
              Para eso armamos el{" "}
              <Link
                href="/diagnostico-de-automatizacion"
                className="text-white underline underline-offset-4"
              >
                diagnóstico de automatización sin cargo
              </Link>
              : una llamada de 30 minutos y un informe con los procesos que más te conviene
              automatizar, con qué herramienta (aunque sea ChatGPT y no nos contrates) y
              el impacto estimado.
            </p>
          ),
        },
      ]}
      related={{
        title: "Seguí leyendo",
        items: [
          {
            href: "/diagnostico-de-automatizacion",
            name: "Diagnóstico de automatización sin cargo",
            description: "30 minutos + informe con tus procesos prioritarios.",
          },
          {
            href: "/agentes-de-ia",
            name: "Agentes de IA a medida",
            description: "Qué construimos y cómo funciona el proceso.",
          },
          {
            href: "/n8n-vs-make-vs-desarrollo-a-medida",
            name: "n8n vs Make vs desarrollo a medida",
            description: "Cuándo conviene el no-code y cuándo el código propio.",
          },
        ],
      }}
      faq={faq}
      ctaLead="¿Querés que miremos el caso concreto de tu empresa? Contanos qué proceso querés automatizar o qué problema querés resolver con IA, y te decimos qué herramienta conviene y con qué presupuesto."
    />
  )
}
