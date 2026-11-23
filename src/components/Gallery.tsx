import { SectionHeader } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';
import {
  GalleryCard,
  MockupWindowsModern,
  MockupWindowsClassic,
  MockupResponderAndroid,
  MockupMassaAndroid,
} from '@/components/Mockups';

export function Gallery() {
  const { ref, visible } = useReveal();
  return (
    <section id="galeria" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Galeria de telas"
          title="Veja como cada sistema funciona"
          description="Demonstrações ilustrativas das interfaces WaSender — não são screenshots oficiais nem integrações ao vivo."
        />

        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-2 lg:gap-8`}
        >
          <GalleryCard platform="Windows" label="Caixa de entrada estilo WhatsApp Web com abas">
            <MockupWindowsModern />
          </GalleryCard>
          <GalleryCard platform="Windows" label="Ferramentas em cards e Kanban de atendimento">
            <MockupWindowsClassic />
          </GalleryCard>
          <GalleryCard platform="Android" label="Respostas automáticas com regras por palavra-chave">
            <MockupResponderAndroid />
          </GalleryCard>
          <GalleryCard platform="Android" label="Campanhas em massa com mídia e agendamento">
            <MockupMassaAndroid />
          </GalleryCard>
        </div>

        <p className="mt-8 text-center text-xs text-navy-400">
          As telas acima são representações ilustrativas criadas para esta página. Não são capturas de tela
          oficiais do produto.
        </p>
      </div>
    </section>
  );
}
