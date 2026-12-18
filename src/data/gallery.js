import { ASSET_MANIFEST } from './assetManifest.js';
import { ASANA_REFERENCES } from './asanaReferences.js';

export const GALLERY_FILTERS = [
  'All Images',
  'Traditional Yoga',
  'Flow Yoga',
  'Beginner Practice',
  'Gentle Yoga',
  'Supported Movement',
  'Meditation',
  'Yoga Studio',
  'Workshops',
  'Nature and Lifestyle',
];

const PHOTO_GALLERY_ITEMS = [
  { id: 'gal-01', title: 'Traditional Sunrise Warrior Practice', category: 'Traditional Yoga', assetKey: 'hero-circle', layout: 'circle' },
  { id: 'gal-02', title: 'Grounded Hatha Standing Group', category: 'Traditional Yoga', assetKey: 'hatha-practice', layout: 'landscape' },
  { id: 'gal-03', title: 'Vrikshasana (Tree Pose) Reference', category: 'Traditional Yoga', assetKey: 'asana-vrikshasana-photo', layout: 'portrait' },
  { id: 'gal-04', title: 'Trikonasana (Triangle Pose) Reference', category: 'Traditional Yoga', assetKey: 'asana-trikonasana-photo', layout: 'landscape' },
  { id: 'gal-05', title: 'Utkatasana (Chair Pose) Reference', category: 'Traditional Yoga', assetKey: 'asana-utkatasana-photo', layout: 'portrait' },
  { id: 'gal-06', title: 'Utthita Parshvakonasana Reference', category: 'Traditional Yoga', assetKey: 'ashtanga-studio', layout: 'landscape' },
  { id: 'gal-07', title: 'Community Vrikshasana Practice in South India', category: 'Traditional Yoga', assetKey: 'group-class', layout: 'landscape' },
  { id: 'gal-08', title: 'Balancing Posture in Morning Light', category: 'Traditional Yoga', assetKey: 'hatha-foundations', layout: 'circle' },

  { id: 'gal-09', title: 'Virabhadrasana II by Calm Water', category: 'Flow Yoga', assetKey: 'vinyasa-flow', layout: 'landscape' },
  { id: 'gal-10', title: 'Mindful Flow Transition I', category: 'Flow Yoga', assetKey: 'vinyasa-t1', layout: 'portrait' },
  { id: 'gal-11', title: 'Mindful Flow Transition II', category: 'Flow Yoga', assetKey: 'vinyasa-t2', layout: 'portrait' },
  { id: 'gal-12', title: 'Mindful Flow Transition III', category: 'Flow Yoga', assetKey: 'vinyasa-t3', layout: 'portrait' },
  { id: 'gal-13', title: 'Garudasana Balancing Movement', category: 'Flow Yoga', assetKey: 'professional-practice', layout: 'landscape' },
  { id: 'gal-14', title: 'Warrior II Reference Alignment', category: 'Flow Yoga', assetKey: 'asana-virabhadrasana2-photo', layout: 'circle' },

  { id: 'gal-15', title: 'Guided Beginner Studio Learning', category: 'Beginner Practice', assetKey: 'beginner-studio', layout: 'landscape' },
  { id: 'gal-16', title: 'Inclusive Women Practice Circle', category: 'Beginner Practice', assetKey: 'womens-circle', layout: 'circle' },
  { id: 'gal-17', title: 'Diverse Adult Group Yoga', category: 'Beginner Practice', assetKey: 'inclusive-practice', layout: 'landscape' },
  { id: 'gal-18', title: 'Seated Learning Circle in Indian Hall', category: 'Beginner Practice', assetKey: 'individual-guidance', layout: 'landscape' },

  { id: 'gal-19', title: 'Balasana (Child Pose) Resting Practice', category: 'Gentle Yoga', assetKey: 'gentle-bolsters', layout: 'circle' },
  { id: 'gal-20', title: 'Gentle Seated Group Practice', category: 'Gentle Yoga', assetKey: 'gentle-rest', layout: 'landscape' },
  { id: 'gal-21', title: 'Yoga Blocks & Mat Composition', category: 'Gentle Yoga', assetKey: 'props-blocks', layout: 'landscape' },

  { id: 'gal-22', title: 'Mature Adult Gentle Indoors Practice', category: 'Supported Movement', assetKey: 'chair-gentle', layout: 'portrait' },
  { id: 'gal-23', title: 'Chair and Block Prop Support', category: 'Supported Movement', assetKey: 'supported-props', layout: 'landscape' },

  { id: 'gal-24', title: 'Quiet Seated Meditation at Dawn', category: 'Meditation', assetKey: 'meditation-hall', layout: 'circle' },
  { id: 'gal-25', title: 'Group Meditation Hall & Cushions', category: 'Meditation', assetKey: 'meditation-integral', layout: 'landscape' },
  { id: 'gal-26', title: 'Reflective Seated Awareness', category: 'Meditation', assetKey: 'meditation-portrait', layout: 'portrait' },
  { id: 'gal-27', title: 'Daylight Seated Mindfulness', category: 'Meditation', assetKey: 'meditation-light', layout: 'landscape' },
  { id: 'gal-28', title: 'Nadi Shodhana Breath Awareness Education', category: 'Meditation', assetKey: 'breath-seated', layout: 'landscape' },
  { id: 'gal-29', title: 'Bhramari Breath Awareness Introduction', category: 'Meditation', assetKey: 'breath-bhramari', layout: 'landscape' },
  { id: 'gal-30', title: 'Stillness & Contemplative Study Detail', category: 'Meditation', assetKey: 'philosophy-journal', layout: 'circle' },
  { id: 'gal-31', title: 'Still Water Horizon Reflection', category: 'Meditation', assetKey: 'still-water-dawn', layout: 'landscape' },

  { id: 'gal-32', title: 'The Sunrise Hall Pavilion', category: 'Yoga Studio', assetKey: 'studio-sunrise-hall', layout: 'landscape' },
  { id: 'gal-33', title: 'Timber & Textile Flow Lounge', category: 'Yoga Studio', assetKey: 'studio-flow-lounge', layout: 'landscape' },
  { id: 'gal-34', title: 'Minimalist Gentle Practice Room', category: 'Yoga Studio', assetKey: 'studio-gentle-room', layout: 'landscape' },
  { id: 'gal-35', title: 'Welcome Reception & Mat Alcove', category: 'Yoga Studio', assetKey: 'studio-welcome-lounge', layout: 'landscape' },
  { id: 'gal-36', title: 'Spacious Daylight Practice Hall', category: 'Yoga Studio', assetKey: 'studio-hall-2', layout: 'landscape' },
  { id: 'gal-37', title: 'Reflection and Reading Corner', category: 'Yoga Studio', assetKey: 'studio-lounge-2', layout: 'landscape' },
  { id: 'gal-38', title: 'Studio Entrance & Rolled Mats', category: 'Yoga Studio', assetKey: 'studio-entrance', layout: 'portrait' },
  { id: 'gal-39', title: 'Organised Mat Storage Collection', category: 'Yoga Studio', assetKey: 'props-mat-storage', layout: 'portrait' },

  { id: 'gal-40', title: 'The Learning Circle Workshop Session', category: 'Workshops', assetKey: 'workshop-session', layout: 'landscape' },
  { id: 'gal-41', title: 'Rolled Practice Mats Before Workshop', category: 'Workshops', assetKey: 'props-mats-rolled', layout: 'landscape' },

  { id: 'gal-42', title: 'Valparai Dawn Hills, Tamil Nadu', category: 'Nature and Lifestyle', assetKey: 'traditional-sunrise', layout: 'landscape' },
  { id: 'gal-43', title: 'Vaigai River Sunrise, Madurai', category: 'Nature and Lifestyle', assetKey: 'retreat-vaigai', layout: 'landscape' },
  { id: 'gal-44', title: 'Western Ghats Dawn Ridges', category: 'Nature and Lifestyle', assetKey: 'retreat-munnar', layout: 'portrait' },
  { id: 'gal-45', title: 'Morning Sky in Hosur, Tamil Nadu', category: 'Nature and Lifestyle', assetKey: 'morning-hosur', layout: 'landscape' },
  { id: 'gal-46', title: 'Golden Evening Horizon', category: 'Nature and Lifestyle', assetKey: 'evening-dusk', layout: 'landscape' },
  { id: 'gal-47', title: 'Outdoor Garden Practice Court', category: 'Nature and Lifestyle', assetKey: 'outdoor-court', layout: 'circle' },
  { id: 'gal-48', title: 'Botanical Courtyard Greenery', category: 'Nature and Lifestyle', assetKey: 'nature-greenery', layout: 'landscape' },
  { id: 'gal-49', title: 'Studio Corner & Folded Textile', category: 'Nature and Lifestyle', assetKey: 'hero-corner', layout: 'portrait' },
  { id: 'gal-50', title: 'Unrolled Practice Surface Detail', category: 'Nature and Lifestyle', assetKey: 'props-detail', layout: 'landscape' },
];

// Include conceptual SVG illustrations from Asana Atlas to enrich educational visual archive (> 50 assets)
const ASANA_CONCEPT_GALLERY = ASANA_REFERENCES.slice(0, 6).map((asana, idx) => ({
  id: `gal-svg-${idx + 1}`,
  title: `${asana.sanskritName} (${asana.englishName}) — Conceptual Line Reference`,
  category: idx % 2 === 0 ? 'Traditional Yoga' : 'Gentle Yoga',
  src: asana.illustration,
  alt: `Conceptual fine-line editorial illustration of ${asana.sanskritName} (${asana.englishName})`,
  layout: 'square',
  license: 'Original LEO Yoga Demo SVG Illustration',
  creator: 'LEO Yoga Demonstration Art Direction',
  isIllustration: true,
}));

export const GALLERY_ITEMS = [
  ...PHOTO_GALLERY_ITEMS.map((item) => {
    const asset = ASSET_MANIFEST[item.assetKey];
    return {
      ...item,
      src: asset.src,
      alt: asset.alt,
      license: asset.license,
      creator: asset.creator,
      isIllustration: false,
    };
  }),
  ...ASANA_CONCEPT_GALLERY,
];

export const GALLERY_MANDATORY_NOTICE =
  'All displayed photographs and illustrations are representative demonstration assets. They do not depict verified LEO Yoga students, instructors, operating facilities or guaranteed practice outcomes.';
