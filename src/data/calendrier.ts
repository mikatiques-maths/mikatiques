// Dates importantes de l'année (affichées sur l'accueil et sur la page /calendrier/).
// debut / fin : date au format AAAA-MM-JJ (fin facultative).
// estimation: true → date pas encore officielle : la carte affiche « date estimée » et la note.
// Une date passée disparaît toute seule de l'affichage.
// Sources (vérifiées le 21/12/2026) : education.gouv.fr (arrêté du 22/10/2025), eduscol.education.gouv.fr
// (dates des examens 2027), devenirenseignant.gouv.fr (concours 2027).

export type CategorieDate = 'examen' | 'vacances' | 'concours';

export interface DateImportante {
  titre: string;
  categorie: CategorieDate;
  debut: string;
  fin?: string;
  estimation?: boolean;
  note?: string;
}

export const CATEGORIES: Record<CategorieDate, string> = {
  examen: 'Examens',
  vacances: 'Vacances',
  concours: 'Concours',
};

export const DATES: DateImportante[] = [
  // ---------- Vacances 2026-2027 ----------
  { titre: 'Vacances de Noël', categorie: 'vacances', debut: '2026-12-19', fin: '2027-01-04', note: 'Reprise des cours le lundi 4 janvier, toutes zones.' },
  { titre: "Vacances d'hiver", categorie: 'vacances', debut: '2027-02-06', fin: '2027-03-08', note: 'Zone C : 6 → 22 févr. · Zone A : 13 févr. → 1er mars · Zone B : 20 févr. → 8 mars (date de reprise).' },
  { titre: 'Vacances de printemps', categorie: 'vacances', debut: '2027-04-03', fin: '2027-05-03', estimation: true, note: 'Probablement : zone C 3 → 19 avril · zone A 10 → 26 avril · zone B 17 avril → 3 mai. À vérifier sur education.gouv.fr.' },
  { titre: "Pont de l'Ascension", categorie: 'vacances', debut: '2027-05-07', note: 'Pas de classe le vendredi 7 mai, toutes zones.' },
  { titre: 'Grandes vacances', categorie: 'vacances', debut: '2027-07-03', note: 'Fin des cours le samedi 3 juillet.' },
  { titre: 'Rentrée 2027', categorie: 'vacances', debut: '2027-09-01', estimation: true, note: 'Pas encore officielle : en général le 1er ou le 2 septembre.' },

  // ---------- Examens (épreuves de maths) ----------
  { titre: 'Bac : spécialité mathématiques', categorie: 'examen', debut: '2027-06-16', fin: '2027-06-18', note: "Les spécialités ont lieu du 16 au 18 juin ; le jour exact de l'épreuve de maths sera précisé sur la convocation." },
  { titre: 'Épreuve anticipée de mathématiques (1re)', categorie: 'examen', debut: '2027-06-21', note: 'Lundi matin, pour tous les élèves de 1re.' },
  { titre: 'Bac : Grand oral', categorie: 'examen', debut: '2027-06-21', fin: '2027-07-02', note: 'Peut porter sur la spécialité maths. Le jour exact dépend de ton académie.' },
  { titre: 'Brevet : épreuve de mathématiques', categorie: 'examen', debut: '2027-06-24', fin: '2027-06-28', note: 'Écrits du brevet les jeudi 24, vendredi 25 et lundi 28 juin ; le jour des maths sera sur la convocation.' },

  // ---------- Concours (mathématiques) ----------
  { titre: 'Agrégation interne de maths : écrits', categorie: 'concours', debut: '2027-01-25', fin: '2027-01-29', estimation: true, note: 'Fenêtre annoncée fin janvier ; le jour exact sera sur la convocation.' },
  { titre: 'Agrégation externe de maths : écrits', categorie: 'concours', debut: '2027-03-04', fin: '2027-03-05', estimation: true, note: 'Écrits de l\'agrégation externe du 17 février au 5 mars ; maths probablement les 4 et 5 mars.' },
  { titre: 'CAPES externe de maths : écrits', categorie: 'concours', debut: '2027-03-16', fin: '2027-03-17', estimation: true, note: 'Annoncés les 16 et 17 mars, de 9 h à 13 h. À confirmer sur Cyclades.' },
  { titre: 'CRPE : écrits (dont mathématiques)', categorie: 'concours', debut: '2027-03-30', fin: '2027-03-31', note: 'Mêmes jours pour le CRPE bac+3 et bac+5.' },
  { titre: 'Oraux du CAPES et de l\'agrégation de maths', categorie: 'concours', debut: '2027-05-15', fin: '2027-07-10', estimation: true, note: "En général de mi-mai à début juillet. Les dates arrivent avec la convocation." },
  { titre: 'Inscriptions aux concours 2028', categorie: 'concours', debut: '2027-10-01', fin: '2027-12-02', estimation: true, note: "CAPES, agrégation, CRPE : sur Cyclades, en général d'octobre à début décembre." },
];
