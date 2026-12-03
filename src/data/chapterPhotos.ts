// A real photograph for each chapter that has a good one. The others show the organisation logo instead. Sources and licences are also listed in public/chapters/SOURCES.md.
export interface ChapterPhoto { label: string; author: string; licence: string; licenceUrl?: string; source: string }
export const chapterPhotos: Record<string, ChapterPhoto> = {
  'dalhousie': { label: 'Goldberg Computer Science Building, Dalhousie University', author: 'Ryan Sharpe', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Goldberg_Computer_Science_Building,_Dalhousie_University_%E2%80%93_Halifax,_NS_%E2%80%93_(2018-08-26).jpg' },
  'waegwoltic-club': { label: 'Swimmers on the Northwest Arm by the Waegwoltic Club, 1942', author: 'E.A. Bollinger, Nova Scotia Archives', licence: 'no known copyright restrictions', source: 'https://commons.wikimedia.org/wiki/File:Waegwoltic_Club_and_swimming_at_Franklin_Park,_Northwest_Arm,_Halifax,_1942_(27692211832).jpg' },
  'ucalgary': { label: 'University of Calgary campus', author: 'Sharon Hahn Darlin', licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0', source: 'https://commons.wikimedia.org/wiki/File:Calgary,_Canada_April_2022_-_University_of_Calgary_12.jpg' },
};
