export default function PassoCertoSite() {
  const teachers = [
    {
      name: "Ana Paula Ribeiro Mandruk",
      role: "Professora de educação infantil e especialista em alfabetização",
      bio: "Mais de 10 anos de experiência com desenvolvimento infantil, reforço escolar e processos de alfabetização com foco individualizado e acolhedor.",
      specialties: ["Alfabetização", "Reforço escolar", "Desenvolvimento infantil"],
      image: "/ana-paula.jpg",
      alt: "Ana Paula Ribeiro Mandruk com um aluno",
    },
    {
      name: "Vanessa Ribeiro Brandão",
      role: "Pedagoga e fundadora da marca",
      bio: "Formada em Pedagogia, atua na construção de trilhas de aprendizagem personalizadas e no acompanhamento próximo das famílias.",
      specialties: ["Pedagogia", "Acompanhamento escolar", "Planejamento individual"],
      image: "/vanessa.jpg",
      alt: "Vanessa Ribeiro Brandão",
    },
  ];

  const services = [
    {
      title: "Reforço escolar particular",
      text: "Atendimento individual para apoiar dificuldades de aprendizagem, deveres, revisão de conteúdos e desenvolvimento da autonomia escolar.",
    },
    {
      title: "Alfabetização e letramento",
      text: "Aulas planejadas para fortalecer leitura, escrita, interpretação e consciência fonológica de forma acolhedora e lúdica.",
    },
    {
      title: "Atendimento presencial, online e híbrido",
      text: "Flexibilidade para famílias da Zona Leste de São Paulo, com opção de aula em casa, no local das professoras ou online.",
    },
    {
      title: "Conteúdo digital e trilhas online",
      text: "Estrutura pronta para futura área do aluno com vídeo-aulas, materiais complementares, cursos e planos com acesso digital.",
    },
  ];

  const plans = [
    {
      name: "Plano Essencial",
      price: "Sob consulta",
      items: [
        "1 aula particular por semana",
        "Atendimento presencial, online ou híbrido",
        "Orientação inicial para a família",
      ],
    },
    {
      name: "Plano Evolução",
      price: "Sob consulta",
      items: [
        "2 aulas por semana",
        "Acompanhamento mais próximo",
        "Sugestão de atividades de apoio",
      ],
      featured: true,
    },
    {
      name: "Plano Digital",
      price: "Sob consulta",
      items: [
        "Acesso à futura área de aulas e cursos online",
        "Materiais de apoio",
        "Ideal para complementar o acompanhamento",
      ],
    },
  ];

  const faqs = [
    {
      q: "Quais idades vocês atendem?",
      a: "Atendemos principalmente crianças de 5 a 12 anos, com foco em educação infantil, alfabetização e reforço escolar.",
    },
    {
      q: "As aulas podem ser na casa do aluno?",
      a: "Sim. O atendimento pode acontecer na casa do aluno, no local das professoras ou online, conforme disponibilidade e necessidade da família.",
    },
    {
      q: "Como funciona o primeiro contato?",
      a: "A família entra em contato pelo site ou WhatsApp, informa a necessidade do aluno e recebe o retorno no formato preferido.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-slate-800">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-[#F5F1E8]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-2xl font-extrabold tracking-tight text-[#0F5B8D]">
              Passo Certo
            </div>
            <div className="text-sm font-medium text-slate-600">
              Reforço escolar e desenvolvimento infantil
            </div>
          </div>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#sobre" className="hover:text-[#0F5B8D]">
              Sobre
            </a>
            <a href="#servicos" className="hover:text-[#0F5B8D]">
              Serviços
            </a>
            <a href="#professoras" className="hover:text-[#0F5B8D]">
              Professoras
            </a>
            <a href="#planos" className="hover:text-[#0F5B8D]">
              Planos
            </a>
            <a href="#contato" className="hover:text-[#0F5B8D]">
              Contato
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0F5B8D] shadow-sm ring-1 ring-slate-200">
              Atendimento presencial, online e híbrido
            </span>
            <h1 className="mt-6 text-4xl font-black leading-tight text-[#0F5B8D] md:text-6xl">
              Aprender com acolhimento é dar o passo certo.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
              Aulas particulares para crianças de 5 a 12 anos, com foco em
              reforço escolar, alfabetização e desenvolvimento individual. Um
              atendimento próximo da família, adaptado à rotina e à necessidade
              de cada aluno.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contato"
                className="rounded-2xl bg-[#F36A21] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                Solicitar atendimento
              </a>
              <a
                href="#planos"
                className="rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#0F5B8D] ring-1 ring-slate-200 transition hover:-translate-y-0.5"
              >
                Conhecer planos
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                ["5 a 12 anos", "Faixa etária principal"],
                ["Zona Leste", "Atendimento em São Paulo"],
                ["Particular", "Aulas com atenção individual"],
              ].map(([title, subtitle]) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
                >
                  <div className="text-lg font-extrabold text-[#0F5B8D]">
                    {title}
                  </div>
                  <div className="text-sm text-slate-600">{subtitle}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-3xl bg-[#FFD34D] blur-2xl opacity-60" />
            <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-3xl bg-[#58C36A] blur-2xl opacity-60" />
            <div className="relative rounded-[2rem] bg-white p-8 shadow-2xl ring-1 ring-slate-200">
              <div className="grid gap-4">
                <div className="rounded-3xl bg-[#F5F1E8] p-6">
                  <div className="text-sm font-bold uppercase tracking-wide text-slate-500">
                    Diferencial
                  </div>
                  <div className="mt-2 text-2xl font-black text-[#0F5B8D]">
                    Plano individual para cada criança
                  </div>
                  <p className="mt-3 text-slate-700">
                    Acompanhamento pensado para a realidade de cada aluno,
                    respeitando o ritmo de aprendizagem e fortalecendo a
                    confiança.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-[#F36A21] p-6 text-white">
                    <div className="text-sm font-bold uppercase tracking-wide text-white/80">
                      Modalidades
                    </div>
                    <div className="mt-2 text-xl font-black">
                      Presencial, online e híbrido
                    </div>
                  </div>
                  <div className="rounded-3xl bg-[#58C36A] p-6 text-white">
                    <div className="text-sm font-bold uppercase tracking-wide text-white/80">
                      Foco
                    </div>
                    <div className="mt-2 text-xl font-black">
                      Alfabetização e reforço escolar
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sobre" className="mx-auto max-w-7xl px-6 py-8 md:py-16">
          <div className="grid gap-8 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 md:grid-cols-2 md:p-12">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0F5B8D]">
                Sobre a marca
              </p>
              <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">
                Um reforço escolar mais humano, próximo e eficiente
              </h2>
            </div>
            <div className="space-y-4 leading-8 text-slate-700">
              <p>
                A Passo Certo nasceu para apoiar crianças e famílias com um
                atendimento pedagógico mais acolhedor, individualizado e
                alinhado ao momento de aprendizagem de cada aluno.
              </p>
              <p>
                O serviço combina experiência em educação infantil,
                alfabetização e reforço escolar com flexibilidade de formato e
                proximidade no atendimento.
              </p>
            </div>
          </div>
        </section>

        <section id="servicos" className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0F5B8D]">
              Serviços
            </p>
            <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">
              Soluções para apoiar o desenvolvimento escolar com segurança e clareza
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="text-xl font-extrabold text-[#0F5B8D]">
                  {service.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-700">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="professoras"
          className="mx-auto max-w-7xl px-6 py-12 md:py-16"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0F5B8D]">
                Professoras
              </p>
              <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">
                Conheça quem conduz essa jornada de aprendizagem
              </h2>
            </div>
            <a href="#cadastro" className="text-sm font-bold text-[#F36A21]">
              Quero me cadastrar como professora parceira
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {teachers.map((teacher) => (
              <div
                key={teacher.name}
                className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-200"
              >
                <div className="grid md:grid-cols-[220px_1fr]">
                  <div className="h-full min-h-[300px] bg-[#F5F1E8]">
                    <img
                      src={teacher.image}
                      alt={teacher.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-black text-[#0F5B8D]">
                      {teacher.name}
                    </h3>
                    <p className="mt-2 font-semibold text-slate-700">
                      {teacher.role}
                    </p>
                    <p className="mt-4 leading-7 text-slate-700">{teacher.bio}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {teacher.specialties.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#F5F1E8] px-4 py-2 text-sm font-semibold text-slate-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="planos" className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0F5B8D]">
              Planos sugeridos
            </p>
            <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">
              Modelos que podem unir aulas particulares e acesso digital
            </h2>
            <p className="mt-4 leading-8 text-slate-700">
              Estrutura pensada para vender tanto o acompanhamento individual
              quanto uma futura área de conteúdos online.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[2rem] p-8 shadow-sm ring-1 ${
                  plan.featured
                    ? "bg-[#0F5B8D] text-white ring-[#0F5B8D]"
                    : "bg-white text-slate-800 ring-slate-200"
                }`}
              >
                <div className="text-sm font-bold uppercase tracking-[0.2em] opacity-80">
                  {plan.name}
                </div>
                <div className="mt-4 text-3xl font-black">{plan.price}</div>
                <ul className="mt-6 space-y-3 text-sm leading-7">
                  {plan.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <a
                  href="#contato"
                  className={`mt-8 inline-flex rounded-2xl px-5 py-3 text-sm font-bold ${
                    plan.featured
                      ? "bg-white text-[#0F5B8D]"
                      : "bg-[#F36A21] text-white"
                  }`}
                >
                  Solicitar informações
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 md:p-12">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0F5B8D]">
                  Área do aluno
                </p>
                <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">
                  Expansão futura para aulas, vídeos, cursos e acompanhamento online
                </h2>
              </div>
              <div className="space-y-4 leading-8 text-slate-700">
                <p>
                  O site já pode nascer preparado para evoluir para uma área
                  restrita do aluno, com acesso mediante contratação.
                </p>
                <p>
                  Nessa etapa futura, a família pode acessar vídeo-aulas,
                  cursos, materiais, agenda, orientações e conteúdos de apoio.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200"
              >
                <h3 className="text-lg font-extrabold text-[#0F5B8D]">
                  {faq.q}
                </h3>
                <p className="mt-3 leading-7 text-slate-700">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="cadastro" className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="rounded-[2rem] bg-[#58C36A] p-8 text-white shadow-xl md:p-12">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">
                  Cadastro futuro
                </p>
                <h2 className="mt-3 text-3xl font-black md:text-4xl">
                  Quer fazer parte da Passo Certo como professora parceira?
                </h2>
                <p className="mt-4 max-w-xl leading-8 text-white/90">
                  Deixe o site pronto para receber novas professoras com
                  formulário de cadastro, análise manual e publicação de perfis
                  aprovados.
                </p>
              </div>
              <div className="flex md:justify-end">
                <a
                  href="#contato"
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#2E7D32]"
                >
                  Quero saber como funciona
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contato" className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 md:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0F5B8D]">
                Contato
              </p>
              <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">
                Vamos entender a necessidade da criança e indicar o melhor formato
              </h2>
              <p className="mt-4 leading-8 text-slate-700">
                Preencha o formulário ou fale pelo WhatsApp. O retorno pode ser
                feito no canal escolhido pela família.
              </p>
              <form className="mt-8 grid gap-4">
                <input
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0"
                  placeholder="Nome do responsável"
                />
                <input
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0"
                  placeholder="Telefone / WhatsApp"
                />
                <input
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0"
                  placeholder="E-mail"
                />
                <input
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0"
                  placeholder="Idade da criança"
                />
                <select className="rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0">
                  <option>Formato desejado</option>
                  <option>Presencial</option>
                  <option>Online</option>
                  <option>Híbrido</option>
                </select>
                <textarea
                  className="min-h-[140px] rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0"
                  placeholder="Conte um pouco sobre a necessidade do aluno"
                />
                <a
                  href="https://wa.me/5511983797537?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Passo%20Certo.%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20as%20aulas."
                  className="inline-flex w-fit rounded-2xl bg-[#0F5B8D] px-6 py-3 text-sm font-bold text-white"
                >
                  Enviar solicitação pelo WhatsApp
                </a>
              </form>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-xl font-black text-[#0F5B8D]">
                  Informações rápidas
                </h3>
                <div className="mt-5 space-y-3 text-slate-700">
                  <p>
                    <span className="font-bold">Região:</span> Zona Leste de São Paulo
                  </p>
                  <p>
                    <span className="font-bold">Modalidades:</span> Presencial,
                    online e híbrido
                  </p>
                  <p>
                    <span className="font-bold">Faixa etária:</span> 5 a 12 anos
                  </p>
                  <p>
                    <span className="font-bold">Atendimento:</span> particular e
                    com horário reservado
                  </p>
                  <p>
                    <span className="font-bold">WhatsApp:</span> (11) 98379-7537
                  </p>
                  <p>
                    <span className="font-bold">Instagram:</span> @passocertoreforco
                  </p>
                  <p>
                    <span className="font-bold">E-mail:</span> passocerto.reforco@gmail.com
                  </p>
                </div>
              </div>

              <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-xl font-black text-[#0F5B8D]">
                  Canais de contato
                </h3>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    className="rounded-2xl bg-[#25D366] px-5 py-3 text-center text-sm font-bold text-white"
                    href="https://wa.me/5511983797537?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Passo%20Certo%20e%20quero%20mais%20informa%C3%A7%C3%B5es%20sobre%20as%20aulas."
                  >
                    Falar pelo WhatsApp
                  </a>
                  <a
                    className="rounded-2xl bg-[#E1306C] px-5 py-3 text-center text-sm font-bold text-white"
                    href="https://instagram.com/passocertoreforco"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver Instagram
                  </a>
                  <a
                    className="rounded-2xl bg-slate-900 px-5 py-3 text-center text-sm font-bold text-white"
                    href="mailto:passocerto.reforco@gmail.com"
                  >
                    Enviar e-mail
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-extrabold text-[#0F5B8D]">
              Passo Certo | Reforço Escolar
            </div>
            <div>Aprender com acolhimento é dar o passo certo.</div>
          </div>
          <div>© 2026 Passo Certo. Todos os direitos reservados.</div>
        </div>
      </footer>
    </div>
  );
}