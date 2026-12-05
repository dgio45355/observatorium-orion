export type MainPageId =
  | 'domov'
  | 'aktualne-na-oblohe'
  | 'pozorovanie-astrofotografia'
  | 'komunita'
  | 'o-nas'
  | 'program'
  | 'technika'
  | 'galeria'
  | 'encyklopedia'
  | 'pravidla'
  | 'rezervacie'
  | 'kontakt';

export type SkySubSection =
  | 'prehlad'
  | 'objekty'
  | 'planety-mesiac'
  | 'slnko'
  | 'hviezdy-suhvezdia'
  | 'galaxie-hmloviny'
  | 'hviezdokopy'
  | 'komety-asteroidy'
  | 'astronomicke-ukazy'
  | 'kalendar'
  | 'podmienky-pocasie'
  | 'kde-pozorovat';

export type ObservingSubSection =
  | 'prehlad'
  | 'dennik'
  | 'galeria-astro'
  | 'svetelne-znecistenie'
  | 'podmienky'
  | 'planovac'
  | 'sprievodca'
  | 'katalog'
  | 'lokality';

export type CommunitySubSection =
  | 'prehlad'
  | 'siet-pozorovatelov'
  | 'vyzvy'
  | 'objekt-mesiaca'
  | 'otazka-tyzdna'
  | 'rekordy'
  | 'myty-fakty'
  | 'chyby'
  | 'ako-zacat'
  | 'vybava'
  | 'etika'
  | 'obcianska-veda';

export type ProgramId =
  | 'Naša najbližšia hviezda'
  | 'Keď sa zotmie'
  | 'Súkromný vesmír';

export interface NavigateOptions {
  skySection?: SkySubSection;
  observingSection?: ObservingSubSection;
  communitySection?: CommunitySubSection;
  program?: ProgramId;
  encyclopediaCategory?: string;
  encyclopediaArticleId?: string;
  encyclopediaHubMode?: 'catalog' | 'atlas' | 'science';
  scrollToTop?: boolean;
}

export type NavigateFn = (page: MainPageId, options?: NavigateOptions) => void;
