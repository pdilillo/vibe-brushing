import { useState } from 'react';
import type { Creature } from '../types';

interface CreatureArtProps {
  creature: Creature;
  size?: number;
  showGunk?: boolean;
  gunkLevel?: number;
  animated?: boolean;
  className?: string;
}

interface SpritesheetConfig {
  frames: number;
  cols: number;
  rows: number;
  frameWidth: number;
  frameHeight: number;
  animationDuration: number;
}

const SPRITESHEET_CREATURES: Record<string, SpritesheetConfig> = {
  // No creatures currently use sprite sheet animation
};

const AVAILABLE_CREATURES = [
  // ==================== SERIES 1 ====================
  // Grassland - Common
  'gear-bunny',
  'mecha-moth',
  'vine-droid',
  'robo-squirrel',
  'buzzer-bee',
  'pixel-fawn',
  'sprocket-snail',
  'flutter-bot',
  // Grassland - Rare
  'thunder-stag',
  'bloom-guardian',
  'prism-fox',
  'echo-owl',
  // Grassland - Legendary
  'natura-prime',
  
  // Coastal - Common
  'turbo-turtle',
  'crank-crab',
  'wave-bot',
  'pearl-pup',
  'coral-crawler',
  'shell-shock',
  'foam-flounder',
  'anchor-pony',
  // Coastal - Rare
  'storm-ray',
  'kraken-kit',
  'siren-synth',
  'tide-titan',
  // Coastal - Legendary
  'ocean-emperor',
  
  // Lava - Common
  'magma-core',
  'pyro-gecko',
  'ember-mech',
  'forge-hound',
  'cinder-snake',
  'slag-slime',
  'coal-critter',
  'blast-bat',
  // Lava - Rare
  'volcano-drake',
  'obsidian-knight',
  'inferno-djinn',
  'molten-mammoth',
  // Lava - Legendary
  'infernal-titan',
  
  // City - Common
  'neon-rat',
  'holo-hound',
  'glitch-cat',
  'drone-pigeon',
  'trash-panda-bot',
  'pixel-roach',
  'subway-worm',
  'vending-mimic',
  // City - Rare
  'cyber-sphinx',
  'neon-dragon',
  'billboard-beast',
  'data-phantom',
  // City - Legendary
  'metro-mind',
  
  // Sky - Common
  'propeller-pup',
  'cloud-crawler',
  'zephyr-bunny',
  'nimbus-kitten',
  'glider-squirrel',
  'breeze-bird',
  'balloon-jellyfish',
  'kite-ray',
  // Sky - Rare
  'thunder-hawk',
  'aurora-serpent',
  'star-whale',
  'wind-djinn',
  // Sky - Legendary
  'celestial-phoenix',
  
  // ==================== SERIES 2 - Grassland ====================
  // Common
  's2-moss-mole',
  's2-crystal-caterpillar',
  's2-hedge-hog',
  's2-pollen-bot',
  's2-grass-slime',
  's2-acorn-knight',
  's2-daisy-drone',
  's2-cricket-bot',
  // Rare
  's2-emerald-elk',
  's2-mushroom-giant',
  's2-willow-wisp',
  's2-mega-slime',
  // Legendary
  's2-crystal-guardian',
  's2-nature-computer',
  
  // ==================== SERIES 3 - Grassland ====================
  // Common
  's3-phantom-rabbit',
  's3-dino-beetle',
  's3-ghost-flower',
  's3-mini-raptor',
  's3-wisp-bug',
  's3-fossil-frog',
  's3-shade-snake',
  's3-dino-chick',
  // Rare
  's3-phantom-stag',
  's3-tricerabot',
  's3-ghost-treant',
  's3-stego-tank',
  // Legendary
  's3-spirit-king',
  's3-brachiobot',
  
  // ==================== SERIES 2 - Coastal ====================
  // Common
  's2-sand-dollar-bot',
  's2-crystal-urchin',
  's2-bubble-blob',
  's2-starfish-drone',
  's2-barnacle-cluster',
  's2-kelp-dancer',
  's2-puffer-tank',
  's2-anemone-bot',
  // Rare
  's2-pearl-dragon',
  's2-giant-clam',
  's2-coral-golem',
  's2-crystal-shark',
  // Legendary
  's2-deep-crystal',
  
  // ==================== SERIES 3 - Coastal ====================
  // Common
  's3-ghost-fish',
  's3-ammonite-bot',
  's3-phantom-crab',
  's3-dunkle-pup',
  's3-wraith-jellyfish',
  's3-sea-scorpion',
  's3-ghost-eel',
  's3-nautilus-bot',
  // Rare
  's3-phantom-kraken',
  's3-mega-shark',
  's3-ship-ghost',
  's3-plesio-sub',
  // Legendary
  's3-sea-phantom',
  
  // ==================== SERIES 2 - Lava ====================
  // Common
  's2-ember-sprite',
  's2-ruby-beetle',
  's2-lava-slime',
  's2-smoke-puff',
  's2-fire-ant',
  's2-sulfur-frog',
  's2-obsidian-crab',
  's2-spark-lizard',
  // Rare
  's2-ruby-serpent',
  's2-forge-titan',
  's2-fire-elemental',
  's2-crystal-wyrm',
  // Legendary
  's2-planet-core',
  
  // ==================== SERIES 3 - Lava ====================
  // Common
  's3-solar-wisp',
  's3-basalt-golem',
  's3-lava-slug',
  's3-vent-worm',
  's3-flame-moth',
  's3-boiling-blob',
  's3-glass-shard',
  // Rare
  's3-volcano-phantom',
  's3-rex-supreme',
  's3-phoenix-ghost',
  's3-allo-hunter',
  // Legendary
  's3-inferno-lord',
  
  // ==================== SERIES 2 - City ====================
  // Common
  's2-wifi-wisp',
  's2-graffiti-blob',
  's2-pipe-critter',
  's2-alley-cat',
  's2-meter-mite',
  's2-cable-snake',
  's2-vent-crawler',
  's2-hydrant-hound',
  // Rare
  's2-arcade-boss',
  's2-skyscraper-golem',
  's2-crystal-spider',
  's2-junk-dragon',
  // Legendary
  's2-internet-spirit',
  
  // ==================== SERIES 3 - City ====================
  // Common
  's3-arcade-ghost',
  's3-concrete-fossil',
  's3-neon-phantom',
  's3-steam-bot',
  's3-holo-owl',
  's3-sonar-bat',
  's3-power-grid',
  's3-error-sprite',
  // Rare
  's3-train-phantom',
  's3-carno-cop',
  's3-theater-ghost',
  's3-urban-raptor',
  // Legendary
  's3-city-specter',
  
  // ==================== SERIES 2 - Sky ====================
  // Common
  's2-breeze-sprite',
  's2-cloud-puff',
  's2-thunder-bird',
  's2-balloon-bug',
  's2-contrail-cat',
  's2-mist-sprite',
  's2-thermal-rider',
  's2-snowflake-sprite',
  // Rare
  's2-storm-giant',
  's2-crystal-griffin',
  's2-aurora-whale',
  's2-moon-moth',
  // Legendary
  's2-sky-leviathan',
  
  // ==================== SERIES 3 - Sky ====================
  // Common
  's3-aurora-wisp',
  's3-moon-moth',
  's3-strato-sphinx',
  's3-jet-rider',
  's3-cosmic-dust',
  's3-rainbow-owl',
  's3-hail-hopper',
  's3-sky-whale',
  // Rare
  's3-moon-phantom',
  's3-quetz-carrier',
  's3-comet-specter',
  's3-ptero-titan',
  // Legendary
  's3-sky-spirit',
  
  // ==================== MYTHIC ====================
  'binsters-claymars',
  'leaf-kong',

  // ==================== SERIES 4 ====================
  // Grassland Common
  's4-iron-wolf',
  's4-razor-stag',
  's4-bunker-boar',
  's4-servo-mantis',
  's4-drill-badger',
  's4-rail-hornet',
  's4-carbon-rhino',
  's4-plate-viper',
  // Grassland Rare
  's4-warden-basilisk',
  's4-siege-minotaur',
  's4-titan-treant',
  's4-thorn-mech',
  // Grassland Legendary
  's4-iron-sovereign',
  's4-verdant-dreadnought',
  // Coastal Common
  's4-harpoon-pike',
  's4-anchor-maw',
  's4-reef-shredder',
  's4-keel-crab',
  's4-torpedo-eel',
  's4-rivet-seahorse',
  's4-abyss-lobster',
  's4-iron-barracuda',
  // Coastal Rare
  's4-trench-kraken',
  's4-dockbreaker-whale',
  's4-cyclone-ray',
  's4-abyss-juggernaut',
  // Coastal Legendary
  's4-leviathan-rig',
  's4-admiral-abyss',
  's4-steel-megalodon',
  // Lava Common
  's4-slag-hyena',
  's4-blast-iguana',
  's4-cinder-scorpion',
  's4-forge-ram',
  's4-smelt-cobra',
  's4-rivet-gorger',
  's4-lava-bulldog',
  's4-crucible-hawk',
  // Lava Rare
  's4-volcanic-behemoth',
  's4-ash-colossus',
  's4-pyro-wyvern',
  's4-core-sabertooth',
  // Lava Legendary
  's4-hellforge-monarch',
  's4-mantle-executor',
  // City Common
  's4-siren-jackal',
  's4-concrete-mauler',
  's4-subway-jaw',
  's4-grid-panther',
  's4-drone-vulture',
  's4-rust-gator',
  's4-cyber-bull',
  's4-shock-baboon',
  // City Rare
  's4-overpass-goliath',
  's4-raid-chimera',
  's4-metal-cerberus',
  's4-barricade-giant',
  // City Legendary
  's4-urban-overlord',
  's4-neon-warlord',
  // Sky Common
  's4-gale-raider',
  's4-jet-harrier',
  's4-steel-albatross',
  's4-thunder-roc',
  's4-gyro-hydra',
  's4-rail-falcon',
  's4-void-osprey',
  's4-storm-jaguar',
  // Sky Rare
  's4-typhoon-drake',
  's4-orbital-griffin',
  's4-tempest-leviathan',
  's4-sky-annihilator',
  // Sky Legendary
  's4-aether-dominator',
  's4-celestial-destroyer',

  // ==================== SERIES 5 - Venom Eden ====================
  // Grassland Common
  's5-bloom-wolf',
  's5-spore-rabbit',
  's5-thorn-boar',
  's5-vine-gecko',
  's5-nettle-deer',
  's5-fungal-bear',
  's5-acid-fox',
  's5-weed-turtle',
  // Grassland Rare
  's5-carnivore-treant',
  's5-miasma-wolf',
  's5-acid-rhino',
  's5-blight-eagle',
  // Grassland Legendary
  's5-eden-sovereign',
  's5-venom-colossus',
  // Coastal Common
  's5-kelp-eel',
  's5-bloom-crab',
  's5-venom-shark',
  's5-jelly-beast',
  's5-mangrove-turtle',
  's5-algae-ray',
  's5-spore-puffer',
  's5-anemone-beast',
  // Coastal Rare
  's5-blight-whale',
  's5-bloom-kraken',
  's5-toxic-serpent',
  's5-coral-giant',
  // Coastal Legendary
  's5-tide-sovereign',
  's5-abyss-bloom',
  // Lava Common
  's5-magma-spore',
  's5-ash-petal',
  's5-fire-vine',
  's5-slag-cap',
  's5-ember-boar',
  's5-toxic-salamander',
  's5-blaze-cactus',
  's5-lava-spore',
  // Lava Rare
  's5-volcano-bloom',
  's5-inferno-treant',
  's5-pyro-bloom',
  's5-heat-bloom',
  // Lava Legendary
  's5-hellbloom-monarch',
  's5-magma-sovereign',
  // City Common
  's5-sewer-vine',
  's5-neon-spore',
  's5-oxide-flower',
  's5-concrete-creeper',
  's5-smog-shroom',
  's5-cable-vine',
  's5-alley-bloom',
  's5-pipe-spore',
  // City Rare
  's5-city-bloom',
  's5-toxic-titan',
  's5-smog-warden',
  's5-neon-bloom',
  // City Legendary
  's5-urban-sovereign',
  's5-metro-eden',
  // Sky Common
  's5-pollen-hawk',
  's5-spore-eagle',
  's5-acid-dove',
  's5-vine-osprey',
  's5-cloud-drake',
  's5-sky-lily',
  's5-petal-phoenix',
  's5-miasma-bat',
  // Sky Rare
  's5-sky-bloom',
  's5-storm-bloom',
  's5-cloud-treant',
  's5-pollen-leviathan',
  // Sky Legendary
  's5-sky-sovereign',
  's5-aether-bloom',

  // ==================== SERIES 6 - Starfall Genesis ====================
  // Grassland Common
  's6-star-wolf',
  's6-comet-rabbit',
  's6-nebula-boar',
  's6-galaxy-gecko',
  's6-nova-deer',
  's6-stellar-bear',
  's6-astral-fox',
  's6-cosmic-turtle',
  // Grassland Rare
  's6-constellation-wolf',
  's6-nebula-rhino',
  's6-pulsar-treant',
  's6-dark-matter-eagle',
  // Grassland Legendary
  's6-astral-sovereign',
  's6-cosmic-colossus',
  // Coastal Common
  's6-star-eel',
  's6-comet-crab',
  's6-nova-shark',
  's6-nebula-jelly',
  's6-galaxy-turtle',
  's6-pulsar-ray',
  's6-stellar-puffer',
  's6-astral-squid',
  // Coastal Rare
  's6-nebula-whale',
  's6-cosmic-kraken',
  's6-star-serpent',
  's6-galaxy-giant',
  // Coastal Legendary
  's6-tide-sovereign',
  's6-abyss-star',
  // Lava Common
  's6-star-lizard',
  's6-nova-hawk',
  's6-pulsar-salamander',
  's6-solar-boar',
  's6-stellar-serpent',
  's6-cosmic-beetle',
  's6-astral-scorpion',
  's6-nebula-bull',
  // Lava Rare
  's6-solar-behemoth',
  's6-nova-wyvern',
  's6-pulsar-sabertooth',
  's6-star-titan',
  // Lava Legendary
  's6-solar-monarch',
  's6-nova-sovereign',
  // City Common
  's6-astral-jackal',
  's6-cosmic-bull',
  's6-nebula-panther',
  's6-star-vulture',
  's6-pulsar-gator',
  's6-nova-baboon',
  's6-stellar-hound',
  's6-galaxy-rat',
  // City Rare
  's6-cosmic-goliath',
  's6-nebula-chimera',
  's6-star-cerberus',
  's6-astral-giant',
  // City Legendary
  's6-cosmic-sovereign',
  's6-nebula-warlord',
  // Sky Common
  's6-star-hawk',
  's6-cosmic-eagle',
  's6-nebula-osprey',
  's6-pulsar-falcon',
  's6-astral-hydra',
  's6-nova-roc',
  's6-galaxy-drake',
  's6-stellar-jaguar',
  // Sky Rare
  's6-cosmic-drake',
  's6-nebula-griffin',
  's6-pulsar-leviathan',
  's6-astral-annihilator',
  // Sky Legendary
  's6-star-dominator',
  's6-cosmic-destroyer',

  // ==================== SERIES 7 - Sky High ====================
  's7-cloud-bun',
  's7-breeze-kitten',
  's7-kite-pup',
  's7-dandelion-drift',
  's7-balloon-frog',
  's7-cotton-moth',
  's7-sky-seed',
  's7-meadow-glider',
  's7-cloud-lamb',
  's7-gust-mouse',
  's7-rainbow-snail',
  's7-thunder-bud',
  's7-parachute-spider',
  's7-cloud-hedgehog',
  's7-altitude-chick',
  's7-sunbeam-hare',
  's7-mist-duck',
  's7-lily-kite',
  's7-storm-fawn',
  's7-halo-fox',
  's7-cloud-stag',
  's7-thunder-owl',
  's7-sky-boar',
  's7-cirrus-bear',
  's7-gale-wolf',
  's7-aurora-deer',
  's7-meadow-sovereign',
  's7-cloud-king',
  's7-storm-guardian',
  's7-zenith-elk',
  's7-cloud-gull',
  's7-spray-kitten',
  's7-bubble-fish',
  's7-tide-kite',
  's7-foam-bunny',
  's7-salt-pup',
  's7-sky-jelly',
  's7-pearl-glider',
  's7-cirrus-crab',
  's7-flying-minnow',
  's7-balloon-shell',
  's7-storm-otter',
  's7-altitude-barnacle',
  's7-wind-pike',
  's7-cloud-clam',
  's7-zephyr-ray',
  's7-nimbus-seal',
  's7-spindrift-mouse',
  's7-spout-whale',
  's7-storm-albatross',
  's7-cloud-kraken',
  's7-sky-narwhal',
  's7-lightning-eel',
  's7-fog-leviathan',
  's7-hurricane-turtle',
  's7-aurora-manta',
  's7-smiling-squall',
  's7-sky-tide',
  's7-cumulus-leviathan',
  's7-horizon-grin',
  's7-cinder-bun',
  's7-ember-kitten',
  's7-ash-balloon',
  's7-thermal-pup',
  's7-spark-moth',
  's7-lava-kite',
  's7-soot-chick',
  's7-cinder-frog',
  's7-ash-mouse',
  's7-plume-lamb',
  's7-obsidian-snail',
  's7-ember-hedgehog',
  's7-updraft-bat',
  's7-magma-duck',
  's7-coal-hare',
  's7-vent-spider',
  's7-flare-seed',
  's7-sunspot-bug',
  's7-thermal-drake',
  's7-ash-phoenix',
  's7-cinder-stag',
  's7-caldera-owl',
  's7-magma-boar',
  's7-ember-bear',
  's7-flare-wolf',
  's7-vent-serpent',
  's7-plume-sovereign',
  's7-thermal-king',
  's7-caldera-guardian',
  's7-zenith-drake',
  's7-roof-bun',
  's7-neon-kitten',
  's7-antenna-pup',
  's7-pigeon-cloud',
  's7-billboard-moth',
  's7-kite-echo',
  's7-alley-balloon',
  's7-roof-frog',
  's7-static-mouse',
  's7-skylight-snail',
  's7-loft-chick',
  's7-line-hedgehog',
  's7-drone-duck',
  's7-mural-hare',
  's7-vent-lamb',
  's7-satellite-spider',
  's7-crosswalk-seed',
  's7-neon-bug',
  's7-skyline-fox',
  's7-storm-pigeon',
  's7-antenna-stag',
  's7-rooftop-owl',
  's7-breeze-boar',
  's7-roof-bear',
  's7-siren-wolf',
  's7-billboard-serpent',
  's7-skyline-sovereign',
  's7-neon-king',
  's7-spire-guardian',
  's7-zenith-gargoyle',
  's7-cirrus-bun',
  's7-jet-kitten',
  's7-strato-pup',
  's7-nimbus-chick',
  's7-balloon-bunch',
  's7-kite-ray',
  's7-frost-moth',
  's7-updraft-frog',
  's7-zephyr-mouse',
  's7-halo-snail',
  's7-thunder-hedgehog',
  's7-glider-hare',
  's7-cumulus-duck',
  's7-strato-lamb',
  's7-wind-spider',
  's7-aurora-bug',
  's7-mist-seed',
  's7-breeze-bat',
  's7-thunderhead-fawn',
  's7-jet-fox',
  's7-cirrus-stag',
  's7-strato-owl',
  's7-gale-boar',
  's7-nimbus-bear',
  's7-altitude-wolf',
  's7-aurora-serpent',
  's7-ceiling-sovereign',
  's7-jet-lion',
  's7-thunder-guardian',
  's7-zenith-roc',
  'cumulonox',
];

const POSSESSED_VARIANTS = [
  'gear-bunny',
  'mecha-moth',
  'turbo-turtle',
  'crank-crab',
  'pyro-gecko',
  'slag-slime',
  'glitch-cat',
  'neon-rat',
  'propeller-pup',
  'nimbus-kitten',
];

export function CreatureArt({ 
  creature, 
  size = 200, 
  showGunk = false, 
  gunkLevel = 0, 
  animated = true,
  className = '' 
}: CreatureArtProps) {
  const [imageError, setImageError] = useState(false);
  const [possessedImageError, setPossessedImageError] = useState(false);
  const hasRasterImage = AVAILABLE_CREATURES.includes(creature.id) && !imageError;
  const hasPossessedImage = POSSESSED_VARIANTS.includes(creature.id) && !possessedImageError;
  const hasSpritesheet = creature.id in SPRITESHEET_CREATURES;
  
  const isFullyPossessed = showGunk && gunkLevel >= 90 && hasPossessedImage;
  
  const isMythic = creature.rarity === 'mythic';
  const isLegendary = creature.rarity === 'legendary';
  const isRare = creature.rarity === 'rare';
  
  const glowAmount = isMythic ? 30 : isLegendary ? 20 : isRare ? 10 : 0;
  const glowColor = isMythic ? '#F97316' : isLegendary ? '#FFD700' : '#60A5FA';
  
  const cleanProgress = showGunk ? Math.max(0, 100 - gunkLevel) / 100 : 1;
  const gunkOpacity = showGunk && !isFullyPossessed ? Math.min(0.8, gunkLevel / 100) : 0;
  const greenTintAmount = showGunk && !isFullyPossessed ? Math.min(100, gunkLevel * 1.5) : 0;
  const redEyeOpacity = showGunk && !isFullyPossessed ? Math.max(0, (gunkLevel - 40) / 60) : 0;
  
  const containerStyle: React.CSSProperties = {
    width: size,
    height: size,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };
  
  const imageWrapperStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    filter: glowAmount > 0 && cleanProgress > 0.5 
      ? `drop-shadow(0 0 ${glowAmount * cleanProgress}px ${glowColor})` 
      : undefined,
    transition: 'filter 0.3s ease',
  };
  
  const imageStyle: React.CSSProperties = {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
    filter: greenTintAmount > 0 
      ? `hue-rotate(${greenTintAmount}deg) saturate(${1 + greenTintAmount / 100}) brightness(${1 - greenTintAmount / 300})`
      : undefined,
    transition: 'filter 0.3s ease',
  };
  
  const gunkOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `url(${import.meta.env.BASE_URL}creatures/gunk-overlay.png)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center top',
    opacity: gunkOpacity,
    pointerEvents: 'none',
    mixBlendMode: 'multiply',
    transition: 'opacity 0.3s ease',
  };
  
  const redEyesStyle: React.CSSProperties = {
    position: 'absolute',
    top: '30%',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '60%',
    height: '20%',
    background: 'radial-gradient(ellipse at 35% 50%, rgba(255,0,0,0.8) 0%, transparent 40%), radial-gradient(ellipse at 65% 50%, rgba(255,0,0,0.8) 0%, transparent 40%)',
    opacity: redEyeOpacity,
    pointerEvents: 'none',
    filter: 'blur(2px)',
    transition: 'opacity 0.3s ease',
  };

  if (hasRasterImage) {
    const possessedImageStyle: React.CSSProperties = {
      maxWidth: '100%',
      maxHeight: '100%',
      objectFit: 'contain',
      filter: 'drop-shadow(0 0 15px rgba(0, 255, 0, 0.5)) drop-shadow(0 0 30px rgba(255, 0, 0, 0.3))',
    };
    
    if (isFullyPossessed) {
      return (
        <div style={containerStyle} className={className}>
          <div 
            style={{
              ...imageWrapperStyle,
              filter: 'drop-shadow(0 0 20px rgba(0, 100, 0, 0.8))',
            }}
            className={animated ? 'animate-creature-idle' : ''}
          >
            <img
              src={`${import.meta.env.BASE_URL}creatures/${creature.id}-possessed.png`}
              alt={`${creature.name} (Possessed)`}
              style={possessedImageStyle}
              onError={() => setPossessedImageError(true)}
            />
          </div>
        </div>
      );
    }
    
    if (hasSpritesheet) {
      const spriteConfig = SPRITESHEET_CREATURES[creature.id];
      const frameAspectRatio = spriteConfig.frameWidth / spriteConfig.frameHeight;
      
      let displayWidth: number;
      let displayHeight: number;
      
      if (frameAspectRatio >= 1) {
        displayWidth = size;
        displayHeight = size / frameAspectRatio;
      } else {
        displayHeight = size;
        displayWidth = size * frameAspectRatio;
      }
      
      const spriteContainerStyle: React.CSSProperties = {
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      };
      
      const animationName = `spritesheet-grid-${spriteConfig.cols}x${spriteConfig.rows}`;
      
      const spriteStyle: React.CSSProperties = {
        width: displayWidth,
        height: displayHeight,
        backgroundImage: `url(${import.meta.env.BASE_URL}creatures/${creature.id}-spritesheet.png)`,
        backgroundSize: `${spriteConfig.cols * 100}% ${spriteConfig.rows * 100}%`,
        backgroundPosition: '0% 0%',
        backgroundRepeat: 'no-repeat',
        filter: greenTintAmount > 0 
          ? `hue-rotate(${greenTintAmount}deg) saturate(${1 + greenTintAmount / 100}) brightness(${1 - greenTintAmount / 300})`
          : undefined,
        animation: animated 
          ? `${animationName} ${spriteConfig.animationDuration}s linear infinite`
          : undefined,
      };
      
      return (
        <div style={containerStyle} className={className}>
          <div style={imageWrapperStyle}>
            <div style={spriteContainerStyle}>
              <div style={spriteStyle} aria-label={creature.name} />
            </div>
          </div>
          
          {showGunk && gunkLevel > 0 && (
            <>
              <div style={gunkOverlayStyle} className="animate-gunk-drip" />
              {redEyeOpacity > 0 && (
                <div style={redEyesStyle} className="animate-pulse-glow" />
              )}
            </>
          )}
        </div>
      );
    }
    
    return (
      <div style={containerStyle} className={className}>
        <div 
          style={imageWrapperStyle}
          className={animated ? 'animate-creature-idle' : ''}
        >
          <img
            src={`${import.meta.env.BASE_URL}creatures/${creature.id}.png`}
            alt={creature.name}
            style={imageStyle}
            onError={() => setImageError(true)}
          />
        </div>
        
        {showGunk && gunkLevel > 0 && (
          <>
            <div style={gunkOverlayStyle} className={animated ? 'animate-gunk-drip' : ''} />
            {redEyeOpacity > 0 && (
              <div style={redEyesStyle} className={animated ? 'animate-pulse-glow' : ''} />
            )}
          </>
        )}
      </div>
    );
  }
  
  return (
    <div style={containerStyle} className={className}>
      <FallbackCreatureArt 
        creature={creature} 
        size={size} 
        animated={animated}
        cleanProgress={cleanProgress}
        gunkOpacity={gunkOpacity}
        redEyeOpacity={redEyeOpacity}
        glowAmount={glowAmount}
        glowColor={glowColor}
      />
    </div>
  );
}

interface FallbackProps {
  creature: Creature;
  size: number;
  animated: boolean;
  cleanProgress: number;
  gunkOpacity: number;
  redEyeOpacity: number;
  glowAmount: number;
  glowColor: string;
}

function FallbackCreatureArt({ 
  creature, 
  size, 
  animated, 
  cleanProgress,
  gunkOpacity,
  redEyeOpacity,
  glowAmount,
  glowColor
}: FallbackProps) {
  const regionColors: Record<string, { primary: string; secondary: string; accent: string }> = {
    grassland: { primary: '#7FD858', secondary: '#FFB6C1', accent: '#FFD700' },
    coastal: { primary: '#4FC3F7', secondary: '#FFE082', accent: '#FF7043' },
    lava: { primary: '#FF7043', secondary: '#FFD54F', accent: '#F44336' },
    city: { primary: '#BA68C8', secondary: '#64B5F6', accent: '#FF4081' },
    sky: { primary: '#81D4FA', secondary: '#FFF59D', accent: '#FFFFFF' },
    all: { primary: '#F97316', secondary: '#FBBF24', accent: '#EF4444' },
  };
  
  const colors = regionColors[creature.region] || regionColors.grassland;
  const isLegendary = creature.rarity === 'legendary';
  
  return (
    <svg 
      viewBox="0 0 100 100"
      width={size} 
      height={size}
      style={{ 
        filter: glowAmount > 0 && cleanProgress > 0.5 
          ? `drop-shadow(0 0 ${glowAmount * cleanProgress}px ${glowColor})` 
          : undefined,
      }}
      className={animated ? 'animate-creature-idle' : ''}
    >
      <defs>
        <linearGradient id={`fallback-body-${creature.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={colors.primary} stopOpacity="1" />
          <stop offset="100%" stopColor={colors.primary} stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id={`fallback-highlight-${creature.id}`} cx="30%" cy="30%" r="60%">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      
      {/* Body */}
      <ellipse 
        cx="50" cy="55" rx={isLegendary ? 35 : 28} ry={isLegendary ? 32 : 26} 
        fill={`url(#fallback-body-${creature.id})`} 
        stroke={colors.accent} 
        strokeWidth="2" 
      />
      <ellipse 
        cx="50" cy="55" rx={isLegendary ? 35 : 28} ry={isLegendary ? 32 : 26} 
        fill={`url(#fallback-highlight-${creature.id})`} 
      />
      
      {/* Face */}
      <ellipse cx="40" cy="50" rx="6" ry="7" fill="white" stroke="#333" strokeWidth="0.5" />
      <ellipse cx="60" cy="50" rx="6" ry="7" fill="white" stroke="#333" strokeWidth="0.5" />
      <ellipse cx="42" cy="51" rx="3" ry="4" fill="#1A1A1A" />
      <ellipse cx="62" cy="51" rx="3" ry="4" fill="#1A1A1A" />
      <ellipse cx="43" cy="49" rx="1.2" ry="1.5" fill="white" />
      <ellipse cx="63" cy="49" rx="1.2" ry="1.5" fill="white" />
      
      {/* Smile */}
      <path d="M 44 65 Q 50 70 56 65" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
      
      {/* Cheeks */}
      <ellipse cx="32" cy="58" rx="5" ry="3" fill={colors.secondary} opacity="0.6" />
      <ellipse cx="68" cy="58" rx="5" ry="3" fill={colors.secondary} opacity="0.6" />
      
      {/* Ears/features based on type */}
      {creature.monsterType.includes('bunny') || creature.monsterType.includes('rabbit') ? (
        <>
          <ellipse cx="35" cy="25" rx="6" ry="18" fill={`url(#fallback-body-${creature.id})`} stroke={colors.accent} strokeWidth="1" />
          <ellipse cx="65" cy="25" rx="6" ry="18" fill={`url(#fallback-body-${creature.id})`} stroke={colors.accent} strokeWidth="1" />
        </>
      ) : creature.monsterType.includes('cat') || creature.monsterType.includes('kitten') ? (
        <>
          <path d="M 30 40 L 25 20 L 40 35" fill={`url(#fallback-body-${creature.id})`} stroke={colors.accent} strokeWidth="1" />
          <path d="M 70 40 L 75 20 L 60 35" fill={`url(#fallback-body-${creature.id})`} stroke={colors.accent} strokeWidth="1" />
        </>
      ) : creature.monsterType.includes('dog') || creature.monsterType.includes('pup') ? (
        <>
          <ellipse cx="28" cy="42" rx="8" ry="14" fill={`url(#fallback-body-${creature.id})`} stroke={colors.accent} strokeWidth="1" transform="rotate(-15 28 42)" />
          <ellipse cx="72" cy="42" rx="8" ry="14" fill={`url(#fallback-body-${creature.id})`} stroke={colors.accent} strokeWidth="1" transform="rotate(15 72 42)" />
        </>
      ) : isLegendary ? (
        <>
          <path d="M 35 30 L 25 10 L 40 25" fill={colors.accent} stroke="#333" strokeWidth="1" />
          <path d="M 65 30 L 75 10 L 60 25" fill={colors.accent} stroke="#333" strokeWidth="1" />
          <path d="M 50 28 L 50 8" stroke={colors.accent} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : null}
      
      {/* Crown for legendary */}
      {isLegendary && (
        <g>
          <path d="M 35 18 L 35 5 L 42 12 L 50 0 L 58 12 L 65 5 L 65 18" fill="#FFD700" stroke="#B8860B" strokeWidth="1" />
        </g>
      )}
      
      {/* Gunk overlay */}
      {gunkOpacity > 0 && (
        <g opacity={gunkOpacity}>
          <ellipse cx="50" cy="50" rx="30" ry="28" fill="#32CD32" opacity="0.5" />
          <path d="M 25 35 Q 30 45 25 55 Q 20 65 30 70" fill="#228B22" opacity="0.6" />
          <path d="M 75 35 Q 70 45 75 55 Q 80 65 70 70" fill="#228B22" opacity="0.6" />
          <circle cx="35" cy="42" r="4" fill="#32CD32" />
          <circle cx="62" cy="65" r="5" fill="#228B22" />
          <circle cx="55" cy="38" r="3" fill="#2E8B2E" />
        </g>
      )}
      
      {/* Red possessed eyes */}
      {redEyeOpacity > 0 && (
        <g opacity={redEyeOpacity}>
          <ellipse cx="40" cy="50" rx="7" ry="8" fill="#FF0000" filter="url(#glow)">
            {animated && <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" />}
          </ellipse>
          <ellipse cx="60" cy="50" rx="7" ry="8" fill="#FF0000" filter="url(#glow)">
            {animated && <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" begin="0.2s" />}
          </ellipse>
        </g>
      )}
    </svg>
  );
}
