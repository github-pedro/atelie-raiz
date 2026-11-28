import {useEffect, useState, type CSSProperties} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {TopNav, TopNavItem} from '@astryxdesign/core/TopNav';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Icon} from '@astryxdesign/core/Icon';
import {Card} from '@astryxdesign/core/Card';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {WhatsAppIcon} from './components/WhatsAppIcon';
import {
  CONTATO,
  SITE_NAME,
  WHATSAPP_DISPLAY,
  linkWhatsApp,
  mensagemProduto,
} from './config';
import {
  categorias,
  creditosFotos,
  formatarPreco,
  produtos,
  type CategoriaId,
  type Produto,
} from './data/produtos';

type Filtro = CategoriaId | 'todos';

const MENU = [
  {label: 'Produtos', href: '#produtos'},
  {label: 'Sobre', href: '#sobre'},
  {label: 'Como pedir', href: '#como-pedir'},
  {label: 'Contato', href: '#contato'},
];

const WHATSAPP_LINK = {target: '_blank', rel: 'noopener'} as const;

// Largura máxima do conteúdo: estrutural, por isso fica em px.
const CONTEUDO_MAX = 1200;

const imagemCobrindo: CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
};

const marca: CSSProperties = {fontFamily: 'var(--font-family-heading)'};

const botaoFlutuante: CSSProperties = {
  position: 'fixed',
  insetBlockEnd: 'var(--spacing-5)',
  insetInlineEnd: 'var(--spacing-5)',
  zIndex: 50,
};

function srcSet(nome: string, larguras: [number, number]) {
  return `/img/${nome}-${larguras[0]}.webp ${larguras[0]}w, /img/${nome}-${larguras[1]}.webp ${larguras[1]}w`;
}

export default function App() {
  const [filtro, setFiltro] = useState<Filtro>('todos');

  return (
    <AppShell
      height="auto"
      variant="surface"
      topNav={
        <TopNav
          label="Menu principal"
          heading={
            <Link href="#inicio" color="primary" type="large" weight="semibold">
              <Text type="inherit" style={marca}>
                {SITE_NAME}
              </Text>
            </Link>
          }
          startContent={MENU.map(item => (
            <TopNavItem key={item.href} label={item.label} href={item.href} />
          ))}
          endContent={
            <Button
              label="Pedir pelo WhatsApp"
              variant="primary"
              size="sm"
              href={linkWhatsApp()}
              {...WHATSAPP_LINK}
              icon={<Icon icon={WhatsAppIcon} size="sm" color="inherit" />}
            />
          }
        />
      }>
      <VStack hAlign="center" paddingInline={4} paddingBlockEnd={10}>
        <VStack width="100%" maxWidth={CONTEUDO_MAX} gap={10}>
          <Hero />
          <Categorias onEscolher={setFiltro} />
          <Produtos filtro={filtro} onFiltro={setFiltro} />
          <Sobre />
          <ComoPedir />
          <PerguntasFrequentes />
          <Divider />
          <Rodape />
        </VStack>
      </VStack>
      <VStack style={botaoFlutuante}>
        <IconButton
          label="Pedir pelo WhatsApp"
          variant="primary"
          size="lg"
          elevation="high"
          href={linkWhatsApp()}
          {...WHATSAPP_LINK}
          icon={<Icon icon={WhatsAppIcon} size="lg" color="inherit" />}
        />
      </VStack>
    </AppShell>
  );
}

function Hero() {
  return (
    <VStack gap={8} paddingBlockStart={8}>
      <VStack gap={6} hAlign="center">
        <VStack gap={3} hAlign="center" maxWidth={720}>
          <Heading level={1} type="display-2" justify="center" textWrap="balance" id="inicio">
            Peças feitas à mão, com carinho e história
          </Heading>
          <Text type="large" color="secondary" justify="center" textWrap="balance">
            Cerâmica, crochê, velas e decoração criados em pequenas tiragens por artesãos da
            região. Cada peça é única, como quem vai recebê-la.
          </Text>
        </VStack>
        <HStack gap={3} wrap="wrap" hAlign="center">
          <Button
            label="Pedir pelo WhatsApp"
            variant="primary"
            size="lg"
            href={linkWhatsApp()}
            {...WHATSAPP_LINK}
            icon={<Icon icon={WhatsAppIcon} size="sm" color="inherit" />}
          />
          <Button label="Ver produtos" variant="secondary" size="lg" href="#produtos" />
        </HStack>
      </VStack>
      <AspectRatio ratio={16 / 9}>
        <img
          style={{...imagemCobrindo, borderRadius: 'var(--radius-page)'}}
          src="/img/hero-1600.webp"
          srcSet={srcSet('hero', [960, 1600])}
          sizes="(max-width: 1232px) 100vw, 1200px"
          width={1600}
          height={900}
          alt="Coleção de vasos de cerâmica artesanal em tons neutros sobre uma prateleira de madeira"
          fetchPriority="high"
        />
      </AspectRatio>
    </VStack>
  );
}

function TituloSecao({id, titulo, apoio}: {id: string; titulo: string; apoio?: string}) {
  return (
    <VStack gap={2}>
      <Heading level={2} type="display-3" id={id}>
        {titulo}
      </Heading>
      {apoio ? <Text color="secondary">{apoio}</Text> : null}
    </VStack>
  );
}

function Categorias({onEscolher}: {onEscolher: (filtro: Filtro) => void}) {
  return (
    <VStack gap={5}>
      <TituloSecao
        id="categorias"
        titulo="Categorias"
        apoio="Escolha uma categoria para ver as peças disponíveis."
      />
      <Grid columns={{minWidth: 240, max: 4}} gap={4}>
        {categorias.map(categoria => (
          <ClickableCard
            key={categoria.id}
            label={`Ver produtos de ${categoria.nome}`}
            href="#produtos"
            onClick={() => onEscolher(categoria.id)}
            variant="green"
            padding={5}>
            <VStack gap={1}>
              <Text type="large" weight="semibold">
                {categoria.nome}
              </Text>
              <Text color="secondary">{categoria.descricao}</Text>
            </VStack>
          </ClickableCard>
        ))}
      </Grid>
    </VStack>
  );
}

function Produtos({filtro, onFiltro}: {filtro: Filtro; onFiltro: (filtro: Filtro) => void}) {
  const visiveis = filtro === 'todos' ? produtos : produtos.filter(p => p.categoria === filtro);

  return (
    <VStack gap={5}>
      <TituloSecao
        id="produtos"
        titulo="Nossos produtos"
        apoio="Gostou de uma peça? Toque em “Quero este” e fale direto com a gente."
      />
      {/* Botões (e não abas) para que cada filtro seja alcançável só com Tab, e quebrem linha no celular. */}
      <HStack gap={2} wrap="wrap" role="group" aria-label="Filtrar produtos por categoria">
        {[{id: 'todos' as const, nome: 'Todos'}, ...categorias].map(opcao => (
          <Button
            key={opcao.id}
            label={opcao.nome}
            size="sm"
            variant={filtro === opcao.id ? 'primary' : 'secondary'}
            aria-pressed={filtro === opcao.id}
            onClick={() => onFiltro(opcao.id)}
          />
        ))}
      </HStack>
      <Text type="supporting" color="secondary" role="status" aria-live="polite">
        {visiveis.length === 1 ? '1 produto' : `${visiveis.length} produtos`}
      </Text>
      <Grid columns={{minWidth: 240, max: 4}} gap={4}>
        {visiveis.map(produto => (
          <CartaoProduto key={produto.id} produto={produto} />
        ))}
      </Grid>
    </VStack>
  );
}

function CartaoProduto({produto}: {produto: Produto}) {
  const categoria = categorias.find(c => c.id === produto.categoria);
  return (
    <Card padding={0} elevation="low" height="100%">
      <VStack height="100%">
        <AspectRatio ratio={4 / 3}>
          <img
            style={imagemCobrindo}
            src={`/img/${produto.imagem}-800.webp`}
            srcSet={srcSet(produto.imagem, [400, 800])}
            sizes="(max-width: 600px) 100vw, 300px"
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            alt={produto.alt}
          />
        </AspectRatio>
        <VStack gap={3} padding={4} vAlign="between" height="100%">
          <VStack gap={1}>
            <Text type="supporting" weight="semibold" style={{color: 'var(--color-text-green)'}}>
              {categoria?.nome}
            </Text>
            <Heading level={3}>{produto.nome}</Heading>
            <Text color="secondary">{produto.descricao}</Text>
          </VStack>
          <HStack gap={2} vAlign="center" hAlign="between" wrap="wrap">
            <Text type="large" weight="semibold" hasTabularNumbers>
              {formatarPreco(produto.precoCentavos)}
            </Text>
            <Button
              label={`Quero este: ${produto.nome}`}
              variant="primary"
              size="sm"
              href={linkWhatsApp(mensagemProduto(produto.nome))}
              {...WHATSAPP_LINK}>
              Quero este
            </Button>
          </HStack>
        </VStack>
      </VStack>
    </Card>
  );
}

function Sobre() {
  return (
    <Grid columns={{minWidth: 300, max: 2}} gap={8} align="center">
      <VStack gap={4}>
        <TituloSecao id="sobre" titulo="Sobre o ateliê" />
        {/* [PREENCHER] Texto real do "Sobre". Os dois parágrafos abaixo são provisórios. */}
        <Text as="p">
          O Ateliê Raiz nasceu da vontade de valorizar o trabalho manual e as histórias por trás
          de cada peça. Reunimos o que fazemos com artesãos da região que, como nós, acreditam
          em produzir com calma, em pequenas quantidades e com materiais escolhidos a dedo.
        </Text>
        <Text as="p">
          Cada vaso é modelado e queimado no ateliê, cada manta é tecida ponto a ponto e cada
          vela é derramada à mão. Por isso, duas peças nunca são exatamente iguais: as pequenas
          diferenças são a marca de quem fez.
        </Text>
      </VStack>
      <AspectRatio ratio={4 / 3}>
        <img
          style={{...imagemCobrindo, borderRadius: 'var(--radius-container)'}}
          src="/img/sobre-1000.webp"
          srcSet={srcSet('sobre', [600, 1000])}
          sizes="(max-width: 700px) 100vw, 600px"
          width={1000}
          height={750}
          loading="lazy"
          decoding="async"
          alt="Torno de oleiro cercado por peças de cerâmica e ferramentas em um ateliê"
        />
      </AspectRatio>
    </Grid>
  );
}

const PASSOS = [
  {titulo: 'Escolha a peça', texto: 'Navegue pelos produtos e encontre a que combina com você.'},
  {titulo: 'Chame no WhatsApp', texto: 'Toque em “Quero este” ou use o botão do WhatsApp no canto da tela.'},
  {titulo: 'Combine a entrega', texto: 'Acertamos juntos a entrega ou a retirada no ateliê.'},
];

function ComoPedir() {
  return (
    <VStack gap={5}>
      <TituloSecao id="como-pedir" titulo="Como pedir" apoio="Simples, em três passos." />
      <Grid columns={{minWidth: 220, max: 3}} gap={4}>
        {PASSOS.map((passo, indice) => (
          <Card key={passo.titulo} variant="green" padding={5}>
            <VStack gap={2}>
              <Text type="display-3" weight="semibold" style={{color: 'var(--color-text-green)'}}>
                {indice + 1}
              </Text>
              <Heading level={3}>{passo.titulo}</Heading>
              <Text color="secondary">{passo.texto}</Text>
            </VStack>
          </Card>
        ))}
      </Grid>
      <HStack>
        <Button
          label="Pedir pelo WhatsApp"
          variant="primary"
          href={linkWhatsApp()}
          {...WHATSAPP_LINK}
          icon={<Icon icon={WhatsAppIcon} size="sm" color="inherit" />}
        />
      </HStack>
    </VStack>
  );
}

// [PREENCHER] Respostas reais. As respostas abaixo são provisórias e neutras.
const PERGUNTAS = [
  {
    id: 'prazo',
    pergunta: 'Qual é o prazo de produção?',
    resposta:
      'Peças a pronta entrega saem em poucos dias. Peças feitas sob encomenda têm prazo combinado no atendimento pelo WhatsApp.',
  },
  {
    id: 'entrega',
    pergunta: 'Vocês fazem entrega?',
    resposta:
      'Sim. As opções de entrega e retirada, com prazos e valores, são combinadas no atendimento pelo WhatsApp.',
  },
  {
    id: 'personalizadas',
    pergunta: 'Aceitam encomendas personalizadas?',
    resposta:
      'Conte sua ideia pelo WhatsApp: avaliamos cores, tamanhos e prazos para cada pedido.',
  },
  {
    id: 'pagamento',
    pergunta: 'Quais são as formas de pagamento?',
    resposta: 'As formas de pagamento aceitas são informadas no atendimento pelo WhatsApp.',
  },
];

function PerguntasFrequentes() {
  return (
    <VStack gap={5} maxWidth={760}>
      <TituloSecao id="perguntas" titulo="Perguntas frequentes" />
      <CollapsibleGroup type="single" hasDividers>
        {PERGUNTAS.map(item => (
          <Collapsible
            key={item.id}
            value={item.id}
            trigger={
              <Text type="body" weight="semibold">
                {item.pergunta}
              </Text>
            }>
            <Text color="secondary">{item.resposta}</Text>
          </Collapsible>
        ))}
      </CollapsibleGroup>
    </VStack>
  );
}

// O ano é gravado no build (para o HTML pré-renderizado) e atualizado no navegador.
function useAnoAtual() {
  const [ano, setAno] = useState(__BUILD_YEAR__);
  useEffect(() => setAno(new Date().getFullYear()), []);
  return ano;
}

function Rodape() {
  const ano = useAnoAtual();
  return (
    <VStack gap={6} as="footer">
      <Grid columns={{minWidth: 240, max: 3}} gap={6}>
        <VStack gap={2}>
          <Text type="large" weight="semibold" style={marca}>
            {SITE_NAME}
          </Text>
          <Text color="secondary">Artesanato feito à mão, com carinho e história.</Text>
        </VStack>
        <VStack gap={2}>
          <Heading level={2} id="contato">
            Contato
          </Heading>
          <Text>
            WhatsApp:{' '}
            <Link href={linkWhatsApp()} {...WHATSAPP_LINK} hasUnderline>
              {WHATSAPP_DISPLAY}
            </Link>
          </Text>
          <Text>Instagram: {CONTATO.instagram}</Text>
          <Text>Cidade: {CONTATO.cidade}</Text>
          <Text>Horário: {CONTATO.horario}</Text>
        </VStack>
        <VStack gap={2}>
          <Text weight="semibold">Navegação</Text>
          {MENU.map(item => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </VStack>
      </Grid>
      <VStack gap={2}>
        <Text type="supporting" color="secondary">
          Fotos:{' '}
          {creditosFotos.map((credito, indice) => (
            <Text key={credito.foto} type="inherit">
              {credito.foto} por{' '}
              <Link href={credito.pagina} type="supporting" isExternalLink>
                {credito.autor}
              </Link>
              {indice < creditosFotos.length - 1 ? ' · ' : ''}
            </Text>
          ))}{' '}
          · via Unsplash
        </Text>
        <Text type="supporting" color="secondary">
          Site de demonstração — produtos e preços ilustrativos.
        </Text>
        <Text type="supporting" color="secondary">
          © {ano} {SITE_NAME}. Todos os direitos reservados.
        </Text>
      </VStack>
    </VStack>
  );
}
