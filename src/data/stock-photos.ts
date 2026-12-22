import type { ImageMetadata } from 'astro';
import type { Photo } from '../types/photo';
import instalimeNdertim from '../assets/photos/instalime-ndertim.webp';
import inxhinierPlane from '../assets/photos/inxhinier-plane.webp';
import kabllimPaneli from '../assets/photos/kabllim-paneli.webp';
import kablloTeNgaterruara from '../assets/photos/kabllo-te-ngaterruara.webp';
import kameraSigurie from '../assets/photos/kamera-sigurie.webp';
import kuadroIndustriale from '../assets/photos/kuadro-industriale.webp';
import matjeMultimeter from '../assets/photos/matje-multimeter.webp';
import ndricimDekorativ from '../assets/photos/ndricim-dekorativ.webp';
import ndricimTavani from '../assets/photos/ndricim-tavani.webp';
import projektimVizatime from '../assets/photos/projektim-vizatime.webp';
import smartHomeShtepi from '../assets/photos/smart-home-shtepi.webp';
import smartHomeTelefon from '../assets/photos/smart-home-telefon.webp';

const stock = (src: ImageMetadata, alt: string): Photo => ({ src, alt, illustrative: true });

/** Stock photos from the old site. Every one shows the "Foto ilustruese" label. */
export const photos = {
  construction: stock(instalimeNdertim, 'Inxhinier me laptop duke kontrolluar instalimet në një objekt në ndërtim'),
  engineer: stock(inxhinierPlane, 'Inxhinier me helmetë duke shqyrtuar planin elektrik në objekt'),
  wiring: stock(kabllimPaneli, 'Kabllo të lidhura në terminalet e një paneli elektrik'),
  tangled: stock(kablloTeNgaterruara, 'Kabllo të ngatërruara në një shtyllë elektrike'),
  camera: stock(kameraSigurie, 'Kamera sigurie e montuar në ambient të jashtëm'),
  board: stock(kuadroIndustriale, 'Siguresa dhe komponentë në një kuadër elektrik industrial'),
  measuring: stock(matjeMultimeter, 'Matje e tensionit me multimetër në një kuadër elektrik'),
  livingRoom: stock(ndricimDekorativ, 'Dhomë ndenjeje me ndriçim dekorativ në tavan'),
  ceiling: stock(ndricimTavani, 'Llamba dekorative të varura në tavan'),
  drawings: stock(projektimVizatime, 'Inxhinier me helmetë duke punuar mbi vizatime teknike'),
  smartHouse: stock(smartHomeShtepi, 'Shtëpi e ndriçuar natën, e kontrolluar nga telefoni'),
  phone: stock(smartHomeTelefon, 'Telefon me aplikacion për kontrollin e shtëpisë inteligjente'),
};
