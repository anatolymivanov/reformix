/**
 * Spoken, Spanish and extra Catalan city names for site search.
 * Canonical labels in CITIES are already the official Catalan forms.
 * Accent folding lives in normalizeHubSearch, so Gavà / Gavá need no alias.
 */

export const CITY_SEARCH_ALIASES: Record<string, readonly string[]> = {
  barcelona: ['barna', 'bcn'],
  'hospitalet-de-llobregat': [
    'hospitalet',
    "l'hospitalet",
    'hospitalet de llobregat',
  ],
  'santa-coloma-de-gramenet': [
    'santa coloma',
    'santa coloma de gramanet',
    'gramenet',
    'gramanet',
  ],
  'cornella-de-llobregat': ['cornella', 'cornella de llobregat'],
  'esplugues-de-llobregat': [
    'esplugues',
    'esplugas',
    'esplugas de llobregat',
  ],
  'sant-just-desvern': ['sant just', 'san justo', 'san justo desvern'],
  'sant-joan-despi': ['sant joan', 'san juan despi', 'san juandespi'],
  'sant-boi-de-llobregat': [
    'sant boi',
    'san baudilio',
    'san baudilio de llobregat',
    'san boi',
  ],
  'el-prat-de-llobregat': ['el prat', 'prat', 'prat de llobregat'],
  'sant-adria-de-besos': [
    'sant adria',
    'san adrian',
    'san adrian de besos',
    'san adria',
  ],
  'montcada-i-reixac': [
    'montcada',
    'moncada',
    'montcada y reixach',
    'moncada y reixach',
    'reixac',
    'reixach',
  ],
  terrassa: ['tarrasa'],
  'sant-cugat-del-valles': [
    'sant cugat',
    'san cugat',
    'san cugat del valles',
  ],
  'cerdanyola-del-valles': [
    'cerdanyola',
    'sardanola',
    'sardanyola',
    'cerdanola',
    'sardanola del valles',
  ],
  'barbera-del-valles': ['barbera', 'barbara', 'barbara del valles'],
  'sant-quirze-del-valles': [
    'sant quirze',
    'san quirze',
    'san quirico',
    'san quirico del valles',
  ],
  'badia-del-valles': ['badia', 'badia del valles'],
  'castellar-del-valles': ['castellar'],
  'santa-perpetua-de-mogoda': [
    'santa perpetua',
    'santa perpetua de moguda',
    'mogoda',
    'moguda',
  ],
  polinya: ['polinya', 'polina'],
  'palau-solita-i-plegamans': [
    'palau solita',
    'palau',
    'palau solita y plegamans',
    'palau solita i plegamans',
  ],
  'vilanova-i-la-geltru': [
    'vilanova',
    'villanueva',
    'villanueva y geltru',
    'villanueva y la geltru',
  ],
  sitges: ['sitjas'],
  'premia-de-mar': ['premia', 'premia de mar'],
  'lloret-de-mar': ['lloret'],
  'esparreguera': ['esparraguera'],
};
