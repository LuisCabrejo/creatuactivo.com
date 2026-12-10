/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * La explicación en texto de /servilleta/brasil, en portugués de Brasil (hecha el 6 dic 2026,
 * aprobada el 10 dic). La misma estructura que GuiaPlanServilleta.tsx, con lo que es de allá:
 * la línea Trufado, los reales y las formas de empezar del folleto de Gano Excel
 * Brasil 2026. Datos y fuentes: knowledge_base/paises/BRASIL_2026.md.
 *
 * ⚠️ AQUÍ VIVE EL ÚNICO <h1> DE LA PÁGINA, como en la de Colombia.
 *
 * ⚠️ CUMPLIMIENTO:
 *  · Sin Ganoderma: ningún producto de Brasil lo lleva; el ingrediente es «trufa em pó».
 *  · Sin declaraciones de salud (ANVISA): sabor, presentación y momento.
 *  · Sin promesa de despacho de Gano Excel: el pago y la entrega se acuerdan con el
 *    distribuidor hasta saber cómo compra el cliente en Brasil.
 *  · Sin promesa de ingresos: va la nota legal de Gano Excel Brasil, literal.
 *  · El GEN5 se cuenta en compras de paquetes, nunca en personas.
 *  · Los meses de cada porcentaje del Binario no están confirmados para Brasil: aquí
 *    no se dicen.
 */

'use client';

import { abrirConversacionQueswa, leerRefSocio } from '@/lib/orbe-config';
import { CSS_GUIA } from './GuiaPlanServilleta';

const ATUALIZADA = { iso: '2026-12-10', texto: 'dezembro de 2026' };

/** Los precios, del folleto 2026 («Como começar?»), confirmados con la lista oficial de
 *  São Paulo (10 dic 2026; queswa.app docs/gano/brasil). En los otros estados cambian
 *  con el ICMS: el párrafo de abajo da el rango. El Kit Inicial es la compra mínima de 5
 *  cajas (Director, 10 dic 2026): vale lo que sumen las cinco. Las unidades de cada paquete no se dicen: la página de Gano Brasil trae
 *  dos versiones. */
const FORMAS_DE_COMECAR = [
  { nome: 'ESP 3', detalhe: 'R$ 6.000 em produto · Bônus Binário de 17 % · Bônus GEN5 ativo' },
  { nome: 'ESP 2', detalhe: 'R$ 3.000 em produto · Bônus Binário de 16 % · Bônus GEN5 ativo' },
  { nome: 'ESP 1', detalhe: 'R$ 1.200 em produto · Bônus GEN5 ativo' },
  { nome: 'Kit Inicial', detalhe: 'a compra mínima de 5 caixas, à sua escolha · seu código e seu sistema abertos desde o primeiro dia · Bônus Binário de 10 %' },
];

export default function GuiaPlanServilletaBR() {
  return (
    <section id="guia-plan-servilleta" className="guia-servilleta" aria-labelledby="guia-servilleta-titulo" lang="pt-BR">
      <style dangerouslySetInnerHTML={{ __html: CSS_GUIA }} />
      <div className="guia-wrap">
        <h1 id="guia-servilleta-titulo">
          A apresentação do negócio com a Gano Excel no Brasil, passo a passo
        </h1>
        <p className="guia-firma">
          Preparada pela CreaTuActivo, uma equipe de distribuidores independentes da Gano Excel. A
          apresentação corporativa é publicada pela Gano Excel nos seus próprios canais. Atualizada
          em <time dateTime={ATUALIZADA.iso}>{ATUALIZADA.texto}</time>.
        </p>

        <h2>O que a apresentação conta</h2>

        <h3>1. O problema</h3>
        <p>
          Você trabalha o mês inteiro, mas no dia seguinte ao pagamento esse dinheiro já tem dono: o
          aluguel, as parcelas, as contas. É um ciclo de trabalhar, pagar contas e repetir.
        </p>
        <p>
          A apresentação coloca isso em números: só um terço dos brasileiros conseguiu poupar em 2025
          (ANBIMA e Datafolha, Raio X do Investidor 2026), e 7 em cada 10 benefícios do INSS pagam até
          um salário mínimo (Boletim Estatístico da Previdência Social, dezembro de 2025).
        </p>

        <h3>2. A oportunidade</h3>
        <p>
          Muitas indústrias se modernizaram diante dos nossos olhos: os táxis viraram Uber, os hotéis
          ganharam o Airbnb e as locadoras de vídeo deram lugar à Netflix. Agora é a vez da forma de
          empreender.
        </p>

        <h3>3. A solução: os três elementos</h3>
        <p>
          A solução é ser dono de um sistema de distribuição que cabe no seu celular. Você não constrói
          as peças: se apoia em três que já existem.
        </p>
        <ul>
          <li>
            <strong>Um fabricante:</strong> a Gano Excel fabrica os produtos e paga as comissões.
          </li>
          <li>
            <strong>Um assistente online:</strong> você envia o seu link para quem quiser, e o Queswa,
            a inteligência artificial da CreaTuActivo, atende e orienta essa pessoa a qualquer hora:
            explica os produtos e como o modelo funciona, e tira as dúvidas dela.
          </li>
          <li>
            <strong>Saber o que fazer:</strong> a cada dia, o Queswa mostra o próximo passo para você e
            para quem começar com você, com o mesmo caminho para todos.
          </li>
        </ul>
        <p>
          Os três chegam juntos em um só aplicativo, o Queswa.app. E cada cliente que chega pelo seu
          link fica no seu nome. Cada vez que ele volta a comprar, uma porcentagem fica para você. Isso
          é um ativo: continua produzindo mesmo quando você não está presente.
        </p>

        <h3>4. O que você faz</h3>
        <p>
          Da sua parte, são duas ações: compartilhar o seu link com quem quiser e receber quem chega
          com interesse. Entre as duas está o Queswa, que conversa com cada pessoa e avisa você quando
          alguém está pronto. Quem começa com você recebe os mesmos três elementos e faz exatamente o
          mesmo.
        </p>

        <h3>5. O produto</h3>
        <p>
          No Brasil, a linha é a Trufado: quatro bebidas com trufa em pó, o GanoCafé 3 em 1, o
          Clássico, o Latte e o Chocolate, que pode ser tomado frio ou quente. A trufa é um cogumelo
          comestível, não o bombom. O cliente incorpora a bebida à rotina, nota a diferença e volta a
          pedir, e essa recompra é o que move o negócio.
        </p>

        <h3>6. Os números</h3>
        <p>
          Ganha-se com as compras que seus clientes e distribuidores fazem: de produto e de pacotes
          empresariais. A tela dos números mostra cada uma, e aqui embaixo vai cada uma com o seu nome
          no plano.
        </p>

        <h2>Como se ganha no plano de compensação da Gano Excel</h2>
        <p>
          Tudo o que o plano paga sai do produto que circula pelo seu sistema de distribuição. O plano
          tem doze formas de ganhar, e no começo se explicam duas, cada uma pelo que a move.
        </p>

        <h3>Bônus Binário: o consumo que se repete</h3>
        <p>
          Sai das compras que se repetem na sua rede de clientes e distribuidores. O sistema emparelha
          os pontos do seu lado esquerdo com os do seu lado direito e paga uma porcentagem sobre o que
          foi emparelhado. Por exemplo, com 1.000 pontos de um lado e 5.000 do outro, emparelham-se
          1.000 de cada lado, e os 4.000 que sobram ficam guardados para o ciclo seguinte.
        </p>
        <p>
          A base é de 10 %. Com o ESP 3, o Binário começa em 17 %, e depois vale o maior entre a base e
          o do seu nível. A porcentagem corre sobre o GCV, a soma do volume comissionável (CV) que a
          Gano Excel atribui a cada produto, que é diferente do preço de venda.
        </p>

        <h3>Bônus GEN5: a compra de pacotes empresariais</h3>
        <p>
          Se você começa com um pacote empresarial, cada vez que um é comprado no seu sistema de
          distribuição a Gano Excel paga a você uma comissão direta, até a quinta geração. O valor é o
          menor entre o teto do seu próprio pacote e o que gera o pacote comprado.
        </p>
        <p>
          O plano paga em dólares, convertidos em reais. Os valores em reais da apresentação usam a
          conversão do folheto da Gano Excel Brasil 2026: US$ 1 = R$ 6. A Gano Excel paga toda semana,
          às sextas-feiras.
        </p>

        <h2>As formas de começar</h2>
        <p>São quatro, e em todas o que se paga vira produto:</p>
        <ul>
          {FORMAS_DE_COMECAR.map((f) => (
            <li key={f.nome}>
              <strong>{f.nome}:</strong> {f.detalhe}
            </li>
          ))}
        </ul>
        <p>
          Os valores são os de São Paulo. No Brasil o preço muda de um estado para outro por causa do
          ICMS: o ESP 1, por exemplo, vai de R$ 1.185,54 a R$ 1.277,92, e uma caixa de GanoCafé, de
          R$ 112,05 a R$ 120,78. O valor do seu estado quem informa é o distribuidor
          que compartilhou esta apresentação.
        </p>

        <h2>Como ler o simulador</h2>
        <p>
          O simulador da tela dos números projeta o Bônus Binário nível por nível, na estratégia dos 12
          níveis, com a porcentagem da forma de começar que você escolher. Os valores são um exemplo do
          cálculo do plano, não uma renda esperada nem garantida. Como diz a própria Gano Excel: «A Gano
          Excel não garante nem promete níveis de renda; estes dependem unicamente do desempenho de
          vendas do Vendedor Independente/de Rede relacionado que usa produtos comercializados pela
          Gano Excel que geram Volume Comissionável (CV).»
        </p>

        <div className="guia-faq">
          <h2>Perguntas frequentes</h2>

          <h3>Esta é a apresentação oficial da Gano Excel?</h3>
          <p>
            Não. É a versão da CreaTuActivo, uma equipe de distribuidores independentes. A apresentação
            corporativa é publicada pela Gano Excel nos seus próprios canais.
          </p>

          <h3>A Gano Excel está no Brasil?</h3>
          <p>
            Sim, desde 2025, com sede em São Paulo. A Gano Excel tem 30 anos e presença em mais de 60
            países; o catálogo e os preços mudam de um país para outro.
          </p>

          <h3>Posso perguntar algo que não está aqui?</h3>
          <p>Sim. O Queswa responde a qualquer hora.</p>
          <button
            type="button"
            className="cta-base cta-primary guia-cta"
            onClick={() => abrirConversacionQueswa(leerRefSocio(), 'general')}
          >
            Perguntar ao Queswa →
          </button>
        </div>
      </div>
    </section>
  );
}
