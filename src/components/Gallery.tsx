import { SectionHeader } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';
import {
  GalleryCard,
  MockupWindowsModern,
  MockupWindowsClassic,
} from '@/components/Mockups';

export function Gallery() {
  const { ref, visible } = useReveal();
  return (
    <section id="galeria" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Galeria de telas"
          title="Veja a interface de cada sistema"
          description="Demonstrações ilustrativas das interfaces de WaSender 6.0 e WaSenderBrasil — não são screenshots oficiais nem integrações ao vivo."
        />

        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8`}
        >
          <GalleryCard platform="Windows" label="WaSender 6.0 — caixa de entrada estilo WhatsApp Web com abas">
            <MockupWindowsModern />
          </GalleryCard>
          <GalleryCard platform="Windows" label="WaSenderBrasil — ferramentas em cards e Kanban de atendimento">
            <MockupWindowsClassic />
          </GalleryCard>
        </div>

        <p className="mt-8 text-center text-xs text-navy-400">
          As telas acima são representações ilustrativas criadas para esta página. Não são capturas de tela
          oficiais dos produtos.
        </p>
      </div>
    </section>
  );
}
