// ─── PlayerGrades.tsx ─────────────────────────────────────────────────────────
// Système de niveaux combiné : entraînements + buts
//   • 1 étoile tous les 2 entraînements présents
//   • 1 étoile par but marqué
//   • 5 étoiles totales = niveau suivant
// ──────────────────────────────────────────────────────────────────────────────

import React from 'react';

export type Grade = {
  name: string;
  lvLabel: string; // ex: "Lv 1"
  min: number;     // nombre d'entraînements minimum (par tranche de 2)
  max?: number;
  color: string;
  glow: boolean;
};

// min = nombre total d'étoiles cumulées (entraînements + buts)
// Tous les 5 étoiles → grade suivant
export const GRADES: Grade[] = [
  { name: 'Rookie',       lvLabel: 'Lv 1',  min: 0,   color: '#9ca3af', glow: false },
  { name: 'Bronze',       lvLabel: 'Lv 2',  min: 5,   color: '#cd7f32', glow: false },
  { name: 'Argent',       lvLabel: 'Lv 3',  min: 10,  color: '#94a3b8', glow: false },
  { name: 'Or',           lvLabel: 'Lv 4',  min: 15,  color: '#f59e0b', glow: true  },
  { name: 'Saphir',       lvLabel: 'Lv 5',  min: 20,  color: '#3b82f6', glow: true  },
  { name: 'Émeraude',     lvLabel: 'Lv 6',  min: 25,  color: '#10b981', glow: true  },
  { name: 'Rubis',        lvLabel: 'Lv 7',  min: 30,  color: '#ef4444', glow: true  },
  { name: 'Diamant',      lvLabel: 'Lv 8',  min: 35,  color: '#a855f7', glow: true  },
  { name: 'Platine',      lvLabel: 'Lv 9',  min: 40,  color: '#06b6d4', glow: true  },
  { name: 'Maître',       lvLabel: 'Lv 10', min: 45,  color: '#f97316', glow: true  },
  { name: 'Grand Maître', lvLabel: 'Lv 11', min: 50,  color: '#1f2937', glow: false },
  { name: 'Légendaire',   lvLabel: 'Lv 12', min: 55,  color: 'rainbow', glow: true  },
  { name: 'Immortel',     lvLabel: 'Lv 13', min: 60,  color: '#dc2626', glow: true  },
  { name: 'Divin',        lvLabel: 'Lv 14', min: 65,  color: '#d97706', glow: true  },
  { name: 'Transcendant', lvLabel: 'Lv 15', min: 70,  color: '#7c3aed', glow: true  },
  { name: 'Céleste',      lvLabel: 'Lv 16', min: 75,  color: '#0ea5e9', glow: true  },
  { name: 'Mythique',     lvLabel: 'Lv 17', min: 80,  color: '#ec4899', glow: true  },
  { name: 'Cosmique',     lvLabel: 'Lv 18', min: 85,  color: '#8b5cf6', glow: true  },
  { name: 'Universel',    lvLabel: 'Lv 19', min: 90,  color: '#14b8a6', glow: true  },
  { name: 'HANDBALL GOD', lvLabel: 'Lv 20', min: 95,  color: 'rainbow', glow: true  },
];

const RAINBOW_COLORS = ['#f59e0b', '#10b981', '#3b82f6', '#a855f7', '#ef4444'];

/**
 * Calcule le grade à partir de deux sources d'étoiles combinées :
 *  - 1 étoile tous les 2 entraînements présents
 *  - 1 étoile par but marqué
 * Total des étoiles → grade (chaque tranche de 5 = 1 niveau)
 */
export function computeGrade(totalTrainingPresences: number, totalGoals: number = 0) {
  const trainingStars = Math.floor(totalTrainingPresences / 2);
  const totalStars = trainingStars + totalGoals;
  const gradeIdx = [...GRADES].reverse().findIndex((g) => totalStars >= g.min);
  const grade = GRADES[GRADES.length - 1 - (gradeIdx === -1 ? GRADES.length - 1 : gradeIdx)];
  const starsInLevel = totalStars === 0 ? 0 : ((totalStars - grade.min) % 5) + 1;
  const isRainbow = grade.color === 'rainbow';
  return { grade, totalStars, starsInLevel, isRainbow };
}

// ─── PlayerCard ───────────────────────────────────────────────────────────────
type Player = {
  id: string;
  first_name: string;
  last_name: string;
  birth_date: string | null;
  photo_url: string | null;
  jersey_number: number | null;
};

type PlayerCardProps = {
  player: Player;
  totalTrainingPresences: number;
  totalGoals?: number;
  isMyChild: boolean;
  /** Si true, masque le grade/étoiles (mode parent pour les autres enfants) */
  hideGrade?: boolean;
  age: number | null;
};

export function PlayerCard({ player: p, totalTrainingPresences, totalGoals = 0, isMyChild, hideGrade = false, age }: PlayerCardProps) {
  const { grade, starsInLevel, isRainbow } = computeGrade(totalTrainingPresences, totalGoals);
  const initials = `${p.first_name?.[0] || ''}${p.last_name?.[0] || ''}`.toUpperCase();
  const starColor = isRainbow ? undefined : grade.color;
  const borderColor = isMyChild ? '#0A5FB5' : (grade.name !== 'Rookie' ? grade.color : '#dbe6f2');

  return (
    <div style={{
      background: isMyChild ? 'linear-gradient(135deg,#eaf4ff,#dbeafe)' : 'white',
      borderRadius: 16, padding: 14,
      boxShadow: grade.glow
        ? `0 2px 14px ${isRainbow ? 'rgba(168,85,247,0.3)' : grade.color + '44'}`
        : '0 2px 10px rgba(6,44,93,0.08)',
      border: `2px solid ${borderColor}`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      position: 'relative',
      opacity: hideGrade && !isMyChild ? 0.7 : 1,
    }}>
      {p.jersey_number != null && (
        <div style={{ position: 'absolute', top: 8, left: 8, width: 24, height: 24, borderRadius: '50%', background: '#062C5D', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 900, color: 'white' }}>
          {p.jersey_number}
        </div>
      )}
      {isMyChild && (
        <div style={{ position: 'absolute', top: 6, right: 6, fontSize: 13 }}>👶</div>
      )}

      {/* Avatar */}
      {p.photo_url
        ? <img src={p.photo_url} alt={`${p.first_name} ${p.last_name}`} style={{ width: 62, height: 62, borderRadius: '50%', objectFit: 'cover', border: `3px solid ${borderColor}` }} />
        : <div style={{ width: 62, height: 62, borderRadius: '50%', background: 'linear-gradient(135deg,#0A5FB5,#062C5D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 900, color: 'white' }}>{initials}</div>
      }

      {/* Nom */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: 800, fontSize: 13, color: '#062C5D', lineHeight: 1.2 }}>{p.first_name}</div>
        <div style={{ fontWeight: 900, fontSize: 11, color: '#0A5FB5', textTransform: 'uppercase' }}>{p.last_name}</div>
        {age !== null && <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2, fontWeight: 600 }}>{age} ans</div>}
      </div>

      {/* Grade + étoiles : masqués pour les autres enfants côté parent */}
      {hideGrade && !isMyChild ? (
        <div style={{ fontSize: 9, color: '#c4b5fd', fontWeight: 600 }}>— — —</div>
      ) : grade.name !== 'Rookie' ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, marginTop: 2 }}>
          {/* Lv X + Nom grade */}
          <div style={{ fontSize: 8, fontWeight: 900, color: isRainbow ? '#a855f7' : grade.color, letterSpacing: 0.5 }}>
            {grade.lvLabel}
          </div>
          <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: 0.5, color: isRainbow ? '#a855f7' : grade.color, textTransform: 'uppercase' }}>
            {grade.name}
          </div>
          <div style={{ display: 'flex', gap: 2 }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i} style={{
                fontSize: 11,
                color: i <= starsInLevel
                  ? (isRainbow ? RAINBOW_COLORS[i - 1] : starColor)
                  : '#d1d5db',
                opacity: i <= starsInLevel ? 1 : 0.25,
              }}>★</span>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
          <div style={{ fontSize: 8, fontWeight: 900, color: '#9ca3af', letterSpacing: 0.5 }}>Lv 1</div>
          <div style={{ fontSize: 9, color: '#9ca3af', fontWeight: 700 }}>Rookie</div>
          {totalTrainingPresences > 0 && (
            <div style={{ display: 'flex', gap: 2 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} style={{ fontSize: 11, color: '#d1d5db', opacity: 0.25 }}>★</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── GradeModal ───────────────────────────────────────────────────────────────
export function GradeModal({ onClose }: { onClose: () => void }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
      onClick={onClose}>
      <div style={{ background: 'white', borderRadius: 24, padding: 24, maxWidth: 480, width: '100%', maxHeight: '85vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h3 style={{ margin: 0, color: '#062C5D', fontSize: 18, fontWeight: 900 }}>⭐ Système de niveaux</h3>
          <button onClick={onClose} style={{ border: 'none', background: '#f1f5f9', borderRadius: 10, padding: '6px 12px', cursor: 'pointer', fontWeight: 700, fontSize: 14 }}>✕</button>
        </div>
        <p style={{ margin: '0 0 16px 0', fontSize: 13, color: '#5b6472' }}>
          Les étoiles ★ viennent de <strong>deux sources</strong> :<br/>
          🏃 <strong>1 étoile tous les 2 entraînements</strong> présents<br/>
          ⚽ <strong>1 étoile par but</strong> marqué en match<br/>
          Après <strong>5 étoiles</strong> cumulées, tu passes au niveau suivant !
        </p>
        {GRADES.map((g, idx) => {
          const isRainbow = g.color === 'rainbow';
          return (
            <div key={g.name} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
              borderRadius: 14, marginBottom: 6,
              background: idx % 2 === 0 ? '#f8fbff' : 'white',
              border: `1px solid ${isRainbow ? '#e9d5ff' : g.color + '33'}`,
              boxShadow: g.glow ? `0 1px 8px ${isRainbow ? 'rgba(168,85,247,0.15)' : g.color + '22'}` : 'none',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: isRainbow ? 'linear-gradient(135deg,#f59e0b,#10b981,#3b82f6,#a855f7,#ef4444)' : g.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, flexShrink: 0,
                boxShadow: g.glow ? `0 2px 8px ${isRainbow ? 'rgba(168,85,247,0.4)' : g.color + '66'}` : 'none',
              }}>
                {g.name === 'HANDBALL GOD' ? '👑' : g.name === 'Rookie' ? '🥚' : '★'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 900, fontSize: 12, color: isRainbow ? '#7c3aed' : g.color, letterSpacing: 0.5 }}>
                  {g.lvLabel} · {g.name}
                </div>
                <div style={{ fontSize: 11, color: '#6b7280', marginTop: 1 }}>
                  {g.name === 'Rookie' ? '0 entraînement' : `À partir de ${g.min * 2} entraînements (${g.min} ⭐)`}
                </div>
              </div>
              {g.name !== 'Rookie' && (
                <div style={{ display: 'flex', gap: 2 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} style={{
                      fontSize: 14,
                      color: isRainbow ? RAINBOW_COLORS[i - 1] : g.color,
                      opacity: i <= 3 ? 1 : 0.25,
                    }}>★</span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        <div style={{ marginTop: 16, padding: '12px 14px', background: '#f0fdf4', borderRadius: 12, border: '1px solid #bbf7d0', fontSize: 12, color: '#166534' }}>
          💡 Étoiles grises = ce qu'il reste pour passer au niveau suivant. Tu peux progresser même sans marquer de but en venant à l'entraînement !
        </div>
      </div>
    </div>
  );
}
