// Script pour traduire les raisons en français
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config({ path: '.env.local' });

// Configuration Supabase
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'your-supabase-url';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

// Vérifier la configuration
if (supabaseUrl === 'your-supabase-url' || supabaseAnonKey === 'your-anon-key') {
  console.log('❌ Configuration Supabase manquante !');
  console.log('📝 Ajoutez dans .env.local :');
  console.log('VITE_SUPABASE_URL=https://your-project.supabase.co');
  console.log('VITE_SUPABASE_ANON_KEY=your-anon-key-here');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Traductions des raisons en français
const frenchReasons = {
  'ousmane-dembele-2025': 'Top Mercato a souligné que Dembele a marqué 35 buts et 16 passes décisives dans toutes les compétitions, le distinguant pour le PSG et la Coupe du Monde des Clubs, culminant dans les classements avec 155 points.',
  'lamine-yamal-2025': 'Top Mercato a rapporté que le jeune de 17 ans a enregistré 18 buts et 25 passes décisives ; Real France l\'a classé deuxième avec 127 points, ébloui par sa technique et les comparaisons avec les légendes.',
  'raphinha-dias belloli-2025': 'Top Mercato a noté 34 buts et 25 passes décisives et l\'éclat en Ligue des Champions ; PlanetFootball a dit que ses contributions record et le doublé national l\'ont maintenu dans les discussions du Ballon d\'Or.',
  'mohamed-salah-2025': 'Top Mercato a rapporté que Salah avait 34 buts et 23 passes décisives pour Liverpool mais l\'élimination en Ligue des Champions a entravé ses chances ; PlanetFootball a noté qu\'il menait l\'Europe en buts + passes décisives combinés avant le ralentissement de fin de saison.',
  'kylian-mbappé-2025': 'Top Mercato a écrit que Mbappé a marqué 43 buts et remporté le Soulier d\'Or mais la saison sans trophée du Real Madrid a abaissé ses perspectives de Ballon d\'Or.',
  'vitinha-ferreira-2025': 'Top Mercato a décrit les 8 buts de Vitinha, 5 passes décisives et de nombreuses passes clés ; Real France l\'a classé troisième avec 100 points, PlanetFootball a loué son excellence constante.',
  'khvicha-kvaratskhelia-2025': 'PlanetFootball a noté que Kvaratskhelia a remporté plusieurs titres avec le PSG et ses performances en CL en ont fait un talent unique dans les classements de puissance.',
  'désiré-doué-2025': 'Top Mercato a rapporté qu\'après être devenu titulaire, Doué a explosé avec 16 buts et 16 passes décisives ; PlanetFootball a mis en avant ses exploits en finale de CL et le buzz Golden Boy.',
  'nuno-mendes-2025': 'Sports Illustrated a loué sa constance et son impact aux deux extrémités en tant qu\'arrière gauche du PSG, aidant à remporter les trophées nationaux et européens.',
  'achraf-hakimi-2025': 'Top Mercato a expliqué qu\'Hakimi a marqué 11 buts et 16 passes décisives, livrant des performances décisives ; Real France l\'a classé quatrième avec 62 points.',
  'pedri-gonzález-2025': 'PlanetFootball a observé que Pedri est revenu à son meilleur niveau, orchestrant le milieu de terrain de Barcelone, bien que les efforts ne suffisent peut-être pas à remporter le prix.',
  'gianluigi-donnarumma-2025': 'Top Mercato a mis en avant ses arrêts décisifs et seulement un but encaissé en six matches pour le PSG.',
  'fabián-ruiz-2025': 'Top Mercato a rapporté que Fabián Ruiz a marqué 8 buts et livré 11 passes décisives en 60 matches tout en excellant dans certaines finales du PSG.',
  'cole-palmer-2025': 'PlanetFootball a mis en avant ses exploits en finale : deux buts et une passe décisive contre le PSG.',
  'harry-kane-2025': 'Sports Illustrated a noté les 41 buts et 14 passes décisives de Kane, continuant le score prolifique assurant la conversation du Ballon d\'Or.',
  'phil-foden-2025': 'Real France a placé Foden dans le top six (53 points) et l\'a loué comme meneur de jeu influent pour Manchester City.',
  'rodri-hernández-2025': 'Real France a crédité Rodri de 37 points, reconnaissant sa domination du milieu de terrain et ses contributions clés au succès de Man City.',
  'vinícius-júnior-2025': 'GiveMeSport a inclus Vinícius parmi les principaux prétendants au Ballon d\'Or, mettant en avant son statut d\'attaquant le plus dangereux du Real Madrid.',
  'gonçalo-ramos-2025': 'Le top-20 de GiveMeSport a mentionné Ramos comme prétendant extérieur en raison de ses buts pour le PSG.',
  'michael-olise-2025': 'FootballCritic a classé Olise parmi les 50 meilleurs joueurs, soulignant sa percée pour Crystal Palace.',
  'serhou-guirassy-2025': 'FootballCritic a listé Guirassy dans le top 50, reflétant son record de score prolifique en Bundesliga.',
  'joshua-kimmich-2025': 'FootballCritic a reconnu Kimmich comme performeur top-50, reconnaissant sa polyvalence et son leadership pour le Bayern Munich.',
  'bruno-fernandes-2025': 'FootballCritic a classé Fernandes parmi les meilleurs meneurs de jeu d\'Europe pour sa créativité et son leadership à Manchester United.',
  'florian-wirtz-2025': 'FootballCritic a placé Wirtz dans le top 50 pour son influence créative et ses contributions au score pour Bayer Leverkusen.',
  'joan-garcia-2025': 'FootballCritic a inclus Garcia dans le top 50 pour ses performances fiables en La Liga dans les buts.',
  'alexander-isak-2025': 'FootballCritic a listé Isak dans le top 50 pour ses exploits de scoreur en Premier League.',
  'virgil-van dijk-2025': 'FootballCritic a classé van Dijk dans le top 50 pour son leadership défensif et sa constance à Liverpool.',
  'julian-álvarez-2025': 'FootballCritic a listé Álvarez dans le top 50 reconnaissant son impact à Manchester City.',
  'xavi-simons-2025': 'FootballCritic a classé Simons parmi le top 50 pour sa saison de percée au PSV et RB Leipzig.',
  'luka-modrić-2025': 'FootballCritic a inclus Modrić dans le top 50 pour son influence continue malgré l\'âge.',
  'maximilian-mittelstädt-2025': 'FootballCritic a placé Mittelstädt dans le top 50 pour ses fortes performances d\'arrière gauche.',
  'daniel-vivian-2025': 'FootballCritic a classé Vivian parmi le top 50 pour la solidité défensive à l\'Athletic Bilbao.',
  'amir-rrahmani-2025': 'FootballCritic a classé Rrahmani dans le top 50 pour la fiabilité dans la défense de Naples.',
  'stefan-de vrij-2025': 'FootballCritic a inclus de Vrij dans le top 50 pour ses fortes performances pour l\'Inter Milan.',
  'federico-valverde-2025': 'FootballCritic a listé Valverde dans le top 50 pour son énergie et sa polyvalence au Real Madrid.',
  'rayan-cherki-2025': 'FootballCritic a inclus Cherki dans le top 50 pour le potentiel et la technique à Lyon.',
  'jamal-musiala-2025': 'FootballCritic a classé Musiala dans le top 50 pour son dribble et sa créativité avec le Bayern Munich.',
  'eric-dier-2025': 'FootballCritic a reconnu la polyvalence de Dier en le plaçant parmi les 50 meilleurs performeurs.',
  'kim-min‑jae-2025': 'FootballCritic a inclus Kim dans le top 50 en mettant l\'accent sur sa domination en défense pour le Bayern.',
  'bryan-mbeumo-2025': 'FootballCritic a classé Mbeumo parmi le top 50 pour son impact à Brentford.',
  'alisson-becker-2025': 'FootballCritic a inclus Alisson dans le top 50 pour ses arrêts et son leadership à Liverpool.',
  'nahuel-tenaglia-2025': 'FootballCritic a inclus Tenaglia dans le top 50 pour ses affichages défensifs solides.',
  'nico-schlotterbeck-2025': 'FootballCritic a présenté Schlotterbeck dans le top 50 pour ses performances défensives à Dortmund.',
  'marco-carnesecchi-2025': 'FootballCritic a classé Carnesecchi dans le top 50 pour sa saison impressionnante en Serie A.',
  'waldemar-anton-2025': 'FootballCritic a placé Anton dans le top 50 pour ses fortes affichages défensifs.',
  'omar-marmoush-2025': 'FootballCritic a classé Marmoush dans le top 50 pour ses contributions de buts à Eintracht.',
  'mateo-retegui-2025': 'FootballCritic a inclus Retegui dans le top 50 pour sa prouesse de scoreur.'
};

async function translateReasonsToFrench() {
  console.log('🇫🇷 Début de la traduction des raisons en français...');
  
  try {
    let updatedCount = 0;
    let errorCount = 0;
    
    for (const [playerId, frenchReason] of Object.entries(frenchReasons)) {
      try {
        const { error: updateError } = await supabase
          .from('players')
          .update({ reason: frenchReason })
          .eq('id', playerId);

        if (updateError) {
          console.error(`❌ Erreur lors de la mise à jour de ${playerId}:`, updateError);
          errorCount++;
        } else {
          console.log(`✅ Traduit: ${playerId}`);
          updatedCount++;
        }
      } catch (error) {
        console.error(`❌ Erreur inattendue pour ${playerId}:`, error);
        errorCount++;
      }
    }

    console.log('\n📊 Résumé de la traduction:');
    console.log(`✅ Raisons traduites: ${updatedCount}`);
    console.log(`❌ Erreurs: ${errorCount}`);
    console.log(`📈 Total traité: ${Object.keys(frenchReasons).length}`);
    
    if (errorCount === 0) {
      console.log('\n🎉 Traduction terminée avec succès !');
      console.log('🔄 Vous pouvez maintenant rafraîchir votre application');
    } else {
      console.log('\n⚠️ Traduction terminée avec quelques erreurs');
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error);
  }
}

// Exécuter le script
translateReasonsToFrench().catch(console.error); 