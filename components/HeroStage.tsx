import Image from 'next/image';
import { appPages } from '@/data/appPages';

/** Three real app windows, so visitors see the products before they scroll. */
export default function HeroStage() {
  return (
    <div className="h-wrap">
      <div className="h-stage h-in" aria-hidden>
        <Image className="h-stage__side" {...appPages.murmur.shot!} alt="" sizes="260px" />
        <Image className="h-stage__main" {...appPages.squeeze.shot!} alt="" sizes="(max-width: 800px) 90vw, 640px" priority />
        <Image className="h-stage__side h-stage__side--right" {...appPages.pause.shot!} alt="" sizes="260px" />
      </div>
    </div>
  );
}
