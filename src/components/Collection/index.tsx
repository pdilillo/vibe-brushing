import { useState } from 'react';
import {
  getStoryForCreatureId,
  getStreakStorySlotsSorted,
  STREAK_STORY_POOL
} from '../../data/streakCreatureStories';
import { ALL_CREATURES, CREATURE_SERIES_ORDER, areNonFinaleCreaturesCaught, getElementType, getCreaturesBySeries, isSeriesComplete, getUnlockedSeries } from '../../data/creatures';
import { CreatureArt } from '../CreatureArt';
import type { UserProgress, Creature, CapturedCreature, CreatureSeries } from '../../types';

interface CollectionProps {
  userProgress: UserProgress;
  onBack: () => void;
  /** When true, Sparkle tales shows every story as unlocked for QA (does not persist). */
  sparkleTalesAllUnlockedPreview?: boolean;
}

const SERIES_INFO: Record<CreatureSeries, { name: string; subtitle: string; icon: string; color: string }> = {
  1: { name: 'Series 1', subtitle: 'Original Collection', icon: '🌟', color: 'from-purple-600 to-blue-600' },
  2: { name: 'Series 2', subtitle: 'Crystal Caverns', icon: '💎', color: 'from-cyan-500 to-emerald-500' },
  3: { name: 'Series 3', subtitle: 'Prehistoric Tech', icon: '🦖', color: 'from-orange-500 to-red-500' },
  4: { name: 'Series 4', subtitle: 'Iron Tide Protocol', icon: '🎣', color: 'from-slate-700 to-cyan-700' },
  5: { name: 'Series 5', subtitle: 'Venom Eden', icon: '☣️', color: 'from-lime-600 to-purple-700' },
  6: { name: 'Series 6', subtitle: 'Starfall Genesis', icon: '🌌', color: 'from-indigo-900 to-violet-500' },
  7: { name: 'Series 7', subtitle: 'Sky High', icon: '🪁', color: 'from-sky-400 to-fuchsia-600' },
};

export function Collection({
  userProgress,
  onBack,
  sparkleTalesAllUnlockedPreview = false
}: CollectionProps) {
  const [selectedCreature, setSelectedCreature] = useState<Creature | null>(null);
  const [activeSeries, setActiveSeries] = useState<CreatureSeries>(1);
  const [readingStoryCreatureId, setReadingStoryCreatureId] = useState<string | null>(null);

  const capturedIds = new Set(userProgress.capturedCreatures.map(c => c.id));
  const effectiveUnlockedStoryIds = sparkleTalesAllUnlockedPreview
    ? [...STREAK_STORY_POOL]
    : (userProgress.unlockedCreatureStoryIds ?? []);
  const unlockedStoryIds = new Set(effectiveUnlockedStoryIds);
  const storySlots = getStreakStorySlotsSorted();
  const talesUnlocked = unlockedStoryIds.size;
  const unlockedSeries = getUnlockedSeries(Array.from(capturedIds));
  
  const seriesCreatures = getCreaturesBySeries(activeSeries);
  const mythicCreatures = ALL_CREATURES.filter(c => c.rarity === 'mythic' && !c.appearsLast);
  const finaleVisible = areNonFinaleCreaturesCaught(Array.from(capturedIds));
  const finaleMythics = ALL_CREATURES.filter(
    c => c.appearsLast && c.series === activeSeries && (finaleVisible || capturedIds.has(c.id))
  );
  const roster = ALL_CREATURES.filter(c => !c.appearsLast || finaleVisible || capturedIds.has(c.id));
  
  const groupedCreatures = {
    mythic: activeSeries === 1 ? mythicCreatures : [],
    legendary: seriesCreatures.filter(c => c.rarity === 'legendary'),
    rare: seriesCreatures.filter(c => c.rarity === 'rare'),
    common: seriesCreatures.filter(c => c.rarity === 'common')
  };

  const seriesCapturedCount = seriesCreatures.filter(c => capturedIds.has(c.id)).length;
  const totalCaptured = roster.filter(c => capturedIds.has(c.id)).length;
  const totalCreatures = roster.length;

  const handleCreatureClick = (creature: Creature) => {
    if (capturedIds.has(creature.id)) {
      setSelectedCreature(creature);
    }
  };

  const isSeriesLocked = (series: CreatureSeries) => !unlockedSeries.includes(series);

  const readingCreature =
    readingStoryCreatureId != null
      ? ALL_CREATURES.find(x => x.id === readingStoryCreatureId)
      : undefined;
  const readingTale =
    readingStoryCreatureId != null ? getStoryForCreatureId(readingStoryCreatureId) : undefined;

  return (
    <div className="flex flex-col h-full">
      {sparkleTalesAllUnlockedPreview && (
        <div
          className="shrink-0 px-4 py-2.5 bg-amber-950/80 border-b border-amber-500/35 text-center text-xs font-medium text-amber-100"
          role="status"
        >
          Preview — all Sparkle tales unlocked (not saved)
        </div>
      )}
      <div className="flex items-center justify-between p-4 bg-purple-900/50">
        <button
          onClick={onBack}
          className="px-4 py-2 text-purple-300 bg-purple-800/50 rounded-xl"
        >
          ← Back
        </button>
        <h1 className="text-xl font-bold">My Collection</h1>
        <div className="text-sm text-purple-300">
          {totalCaptured}/{totalCreatures}
        </div>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 px-3 pt-3 pb-2 bg-purple-900/30">
        {CREATURE_SERIES_ORDER.map(series => {
          const info = SERIES_INFO[series];
          const isLocked = isSeriesLocked(series);
          const isActive = activeSeries === series;
          const seriesComplete = isSeriesComplete(series, Array.from(capturedIds));
          const seriesCount = getCreaturesBySeries(series).length;
          const seriesCaught = getCreaturesBySeries(series).filter(c => capturedIds.has(c.id)).length;
          
          return (
            <button
              key={series}
              onClick={() => !isLocked && setActiveSeries(series)}
              disabled={isLocked}
              className={`min-w-0 py-2 px-1 rounded-xl transition-all relative overflow-hidden ${
                isActive
                  ? `bg-gradient-to-r ${info.color} text-white shadow-lg`
                  : isLocked
                    ? 'bg-gray-800/50 text-gray-500 cursor-not-allowed'
                    : 'bg-purple-800/50 text-purple-200 hover:bg-purple-700/50'
              }`}
            >
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-lg">{isLocked ? '🔒' : info.icon}</span>
                <span className="text-[10px] font-bold leading-tight">{info.name}</span>
                {!isLocked && (
                  <span className="text-[10px] opacity-75">
                    {seriesCaught}/{seriesCount}
                    {seriesComplete && ' ✓'}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="px-4 py-2 bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-b border-purple-700/30">
        <div className="flex items-center gap-2">
          <span className="text-lg">{SERIES_INFO[activeSeries].icon}</span>
          <div>
            <h2 className="font-bold text-white">{SERIES_INFO[activeSeries].name}</h2>
            <p className="text-xs text-purple-300">{SERIES_INFO[activeSeries].subtitle}</p>
          </div>
          <div className="ml-auto text-sm text-purple-300">
            {seriesCapturedCount}/{seriesCreatures.length}
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-6 rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-950/40 to-purple-950/50 p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl" aria-hidden>📜</span>
              <div>
                <h2 className="font-bold text-white text-lg leading-tight">Sparkle tales</h2>
                <p className="text-xs text-purple-300">Stories earned from 7-day streaks</p>
              </div>
            </div>
            <span className="text-sm font-semibold text-amber-200 shrink-0">
              {talesUnlocked}/{STREAK_STORY_POOL.length}
            </span>
          </div>
          <ul className="space-y-2">
            {storySlots.map(({ creatureId }) => {
              const creature = ALL_CREATURES.find(c => c.id === creatureId);
              const unlocked = unlockedStoryIds.has(creatureId);
              const story = getStoryForCreatureId(creatureId);
              if (!creature || !story) return null;
              return (
                <li key={creatureId}>
                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => setReadingStoryCreatureId(creatureId)}
                      className="w-full flex items-center gap-3 rounded-xl bg-purple-800/50 hover:bg-purple-700/50 border border-purple-500/30 px-3 py-3 text-left transition-colors"
                    >
                      <span className="text-2xl shrink-0" aria-hidden>📜</span>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-white truncate">{creature.name}</div>
                        <div className="text-xs text-purple-300">Tap to read</div>
                      </div>
                      <span className="text-purple-300 text-sm shrink-0">Read</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 rounded-xl bg-purple-950/60 border border-purple-700/30 px-3 py-3 opacity-80">
                      <span className="text-2xl shrink-0 relative" aria-hidden>
                        📜
                        <span className="absolute -bottom-0.5 -right-0.5 text-sm" aria-hidden>
                          🔒
                        </span>
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-purple-400 truncate">{creature.name}</div>
                        <div className="text-xs text-purple-500">Unlock from a 7-day streak prize</div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {activeSeries === 1 && groupedCreatures.mythic.length > 0 && (
          <CreatureSection
            title="🐉 Mythic"
            creatures={groupedCreatures.mythic}
            capturedIds={capturedIds}
            color="rainbow"
            onCreatureClick={handleCreatureClick}
          />
        )}
        
        <CreatureSection
          title="✨ Legendary"
          creatures={groupedCreatures.legendary}
          capturedIds={capturedIds}
          color="yellow"
          onCreatureClick={handleCreatureClick}
        />
        
        <CreatureSection
          title="💎 Rare"
          creatures={groupedCreatures.rare}
          capturedIds={capturedIds}
          color="purple"
          onCreatureClick={handleCreatureClick}
        />
        
        <CreatureSection
          title="🌟 Common"
          creatures={groupedCreatures.common}
          capturedIds={capturedIds}
          color="gray"
          onCreatureClick={handleCreatureClick}
        />

        {finaleMythics.length > 0 && (
          <CreatureSection
            title="🐉 Mythic"
            creatures={finaleMythics}
            capturedIds={capturedIds}
            color="rainbow"
            onCreatureClick={handleCreatureClick}
          />
        )}
      </div>
      
      <div className="p-4 bg-purple-900/50">
        <div className="flex justify-around text-center">
          <div>
            <div className="text-2xl font-bold text-yellow-400">{userProgress.currentStreak}</div>
            <div className="text-xs text-purple-300">Day Streak</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-400">{userProgress.totalSessions}</div>
            <div className="text-xs text-purple-300">Total Sessions</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-pink-400">{userProgress.longestStreak}</div>
            <div className="text-xs text-purple-300">Best Streak</div>
          </div>
        </div>
      </div>

      {selectedCreature && (
        <CreatureDetailModal
          creature={selectedCreature}
          capturedCreatures={userProgress.capturedCreatures}
          onClose={() => setSelectedCreature(null)}
        />
      )}

      {readingCreature && readingTale && (
        <StoryReaderModal
          creature={readingCreature}
          body={readingTale.body}
          onClose={() => setReadingStoryCreatureId(null)}
        />
      )}
    </div>
  );
}

function StoryReaderModal({
  creature,
  body,
  onClose
}: {
  creature: Creature;
  body: string;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-reader-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[85vh] rounded-2xl bg-purple-900/95 border border-purple-500/40 shadow-2xl overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-purple-800/90 flex items-center justify-center text-purple-200 hover:bg-purple-700 z-10"
          aria-label="Close"
        >
          ✕
        </button>
        <div className="p-6 pt-14 overflow-y-auto">
          <h2 id="story-reader-title" className="text-xl font-bold text-amber-200 mb-1">
            {creature.name}
          </h2>
          <p className="text-xs text-purple-400 mb-4">Sparkle tale</p>
          <p className="text-sm text-purple-100 leading-relaxed whitespace-pre-wrap">{body}</p>
        </div>
      </div>
    </div>
  );
}

interface CreatureSectionProps {
  title: string;
  creatures: Creature[];
  capturedIds: Set<string>;
  color: 'yellow' | 'purple' | 'gray' | 'rainbow';
  onCreatureClick: (creature: Creature) => void;
}

function CreatureSection({ title, creatures, capturedIds, color, onCreatureClick }: CreatureSectionProps) {
  const capturedCount = creatures.filter(c => capturedIds.has(c.id)).length;
  
  const colorClasses = {
    rainbow: 'border-orange-500/50 bg-gradient-to-r from-orange-900/20 via-red-900/20 to-yellow-900/20',
    yellow: 'border-yellow-500/30 bg-yellow-900/10',
    purple: 'border-purple-500/30 bg-purple-900/10',
    gray: 'border-gray-500/30 bg-gray-900/10'
  };
  
  if (creatures.length === 0) return null;
  
  return (
    <div className={`mb-6 p-4 rounded-2xl border ${colorClasses[color]}`}>
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-bold">{title}</h2>
        <span className="text-sm text-purple-300">{capturedCount}/{creatures.length}</span>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        {creatures.map(creature => {
          const isCaptured = capturedIds.has(creature.id);
          
          return (
            <button
              key={creature.id}
              onClick={() => onCreatureClick(creature)}
              disabled={!isCaptured}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center p-2 transition-all ${
                isCaptured
                  ? 'bg-purple-800/50 hover:bg-purple-700/50 cursor-pointer active:scale-95'
                  : 'bg-purple-900/30 opacity-50 cursor-default'
              }`}
            >
              <div className={`${isCaptured ? 'animate-float' : 'grayscale opacity-50'}`}>
                {isCaptured ? (
                  <CreatureArt creature={creature} size={48} animated={false} />
                ) : (
                  <div className="w-12 h-12 flex items-center justify-center text-2xl">❓</div>
                )}
              </div>
              <div className="text-xs text-center mt-1 truncate w-full">
                {isCaptured ? creature.name : '???'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface CreatureDetailModalProps {
  creature: Creature;
  capturedCreatures: CapturedCreature[];
  onClose: () => void;
}

function CreatureDetailModal({ creature, capturedCreatures, onClose }: CreatureDetailModalProps) {
  const captureCount = capturedCreatures.filter(c => c.id === creature.id).length;
  const elementType = getElementType(creature.region);
  
  const elementColors: Record<string, string> = {
    Nature: 'bg-green-600',
    Water: 'bg-blue-600',
    Fire: 'bg-orange-600',
    Electric: 'bg-yellow-500',
    Air: 'bg-cyan-500',
    Cosmic: 'bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500',
  };

  const rarityColors: Record<string, string> = {
    common: 'text-gray-300',
    rare: 'text-purple-400',
    legendary: 'text-yellow-400',
    mythic: 'text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-yellow-400',
  };

  const formatHeight = (cm: number): string => {
    if (cm >= 100) {
      return `${(cm / 100).toFixed(1)}m`;
    }
    return `${cm}cm`;
  };

  const formatWeight = (kg: number): string => {
    if (kg >= 1000) {
      return `${(kg / 1000).toFixed(1)}t`;
    }
    if (kg < 1) {
      return `${(kg * 1000).toFixed(0)}g`;
    }
    return `${kg}kg`;
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-purple-900/95 rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl border border-purple-500/30"
        onClick={e => e.stopPropagation()}
      >
        <div className="relative bg-gradient-to-b from-purple-800/50 to-transparent p-6 flex flex-col items-center">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-purple-800/80 flex items-center justify-center text-purple-300 hover:bg-purple-700/80 transition-colors"
          >
            ✕
          </button>
          
          <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-purple-800/80 text-xs text-purple-300">
            Series {creature.series}
          </div>
          
          <div className="animate-float">
            <CreatureArt creature={creature} size={120} animated={true} />
          </div>
          
          <h2 className={`text-2xl font-bold mt-4 ${rarityColors[creature.rarity]}`}>
            {creature.name}
          </h2>
          
          <div className="flex gap-2 mt-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${elementColors[elementType]}`}>
              {elementType}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-700/60 text-purple-200 capitalize">
              {creature.rarity}
            </span>
          </div>
        </div>
        
        <div className="px-6 pb-6">
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-purple-800/40 rounded-xl p-3 text-center">
              <div className="text-lg font-bold text-white">{formatHeight(creature.height)}</div>
              <div className="text-xs text-purple-300">Height</div>
            </div>
            <div className="bg-purple-800/40 rounded-xl p-3 text-center">
              <div className="text-lg font-bold text-white">{formatWeight(creature.weight)}</div>
              <div className="text-xs text-purple-300">Weight</div>
            </div>
            <div className="bg-purple-800/40 rounded-xl p-3 text-center">
              <div className="text-lg font-bold text-yellow-400">×{captureCount}</div>
              <div className="text-xs text-purple-300">Caught</div>
            </div>
          </div>
          
          <div className="bg-purple-800/30 rounded-xl p-4">
            <p className="text-sm text-purple-100 leading-relaxed">
              {creature.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
