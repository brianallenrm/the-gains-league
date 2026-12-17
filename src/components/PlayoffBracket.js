/**
 * Playoff Bracket Component — The Gains League 2026
 * Visual Sleeper-style tournament tree powered by live winners_bracket API.
 */

function getScoreForRoster(weeklyMatchups, week, rosterId) {
  if (!rosterId || !weeklyMatchups || !weeklyMatchups[week]) return null;
  const entry = weeklyMatchups[week].find(m => m.roster_id === rosterId);
  if (!entry) return null;
  return typeof entry.points === 'number' ? entry.points : null;
}

function renderTeamSlot({ team, score, isWinner, isLoser, isBye = false, tbdLabel = 'Por definir', tbdSub = '', highlightSeed = false }) {
  if (isBye) {
    return `
      <div class="pb-slot pb-slot-bye">
        <span class="pb-bye-label">BYE • DESCANSO</span>
      </div>`;
  }

  if (!team) {
    return `
      <div class="pb-slot pb-slot-tbd">
        <div class="pb-tbd-avatar">?</div>
        <div class="pb-team-meta">
          <div class="pb-team-name pb-tbd-text">${tbdLabel}</div>
          ${tbdSub ? `<div class="pb-team-sub">${tbdSub}</div>` : ''}
        </div>
        <div class="pb-score pb-score-empty">—</div>
      </div>`;
  }

  const hasScore = score !== null && score > 0;
  const slotClasses = [
    'pb-slot',
    isWinner ? 'pb-winner' : '',
    isLoser ? 'pb-loser' : '',
    highlightSeed ? 'pb-seed-highlight' : ''
  ].filter(Boolean).join(' ');

  return `
    <div class="${slotClasses}">
      <div class="pb-avatar-wrap">
        <img class="pb-avatar" src="${team.avatar || '/logo.jpg'}" alt="${team.teamName}" onerror="this.src='/logo.jpg'">
        <span class="pb-seed-badge">${team.rank || ''}</span>
      </div>
      <div class="pb-team-meta">
        <div class="pb-team-name">${team.teamName}</div>
        <div class="pb-team-sub">${team.displayName} • ${team.wins}-${team.losses}</div>
      </div>
      <div class="pb-score ${isWinner ? 'pb-score-win' : ''}">
        ${hasScore ? score.toFixed(2) : '—'}
      </div>
    </div>`;
}

function renderMatchBox(topHtml, bottomHtml, extraClass = '') {
  return `
    <div class="pb-match ${extraClass}">
      ${topHtml}
      <div class="pb-divider"></div>
      ${bottomHtml}
    </div>`;
}

export function renderPlayoffBracket(winnersBracket = [], teams = [], weeklyMatchups = {}, currentWeek = 15, losersBracket = []) {
  const teamMap = Object.fromEntries((teams || []).map(t => [t.rosterId, t]));

  // Mapear cada partido del winners_bracket y losers_bracket por su id `m`
  const byM = Object.fromEntries((winnersBracket || []).map(b => [b.m, b]));
  const byL = Object.fromEntries((losersBracket || []).map(b => [b.m, b]));

  // Fallbacks seguros con la estructura real de 6 equipos si la API tarda o está vacía
  const m1 = byM[1] || { m: 1, r: 1, t1: 10, t2: 5, w: null, l: null }; // #4 vs #5 (Semana 15)
  const m2 = byM[2] || { m: 2, r: 1, t1: 3, t2: 11, w: null, l: null }; // #6 vs #3 (Semana 15)
  const m3 = byM[3] || { m: 3, r: 2, t1: 1, t2: null, w: null, l: null }; // #1 vs Ganador M1 (Semana 16)
  const m4 = byM[4] || { m: 4, r: 2, t1: 9, t2: null, w: null, l: null }; // #2 vs Ganador M2 (Semana 16)
  const m5 = byM[5] || { m: 5, r: 2, t1: null, t2: null, w: null, l: null, p: 5 }; // 5to Lugar (Semana 16)
  const m6 = byM[6] || { m: 6, r: 3, t1: null, t2: null, w: null, l: null, p: 1 }; // Gran Final (Semana 17)
  const m7 = byM[7] || { m: 7, r: 3, t1: null, t2: null, w: null, l: null, p: 3 }; // 3er Lugar (Semana 17)

  const seed1 = teamMap[m3.t1] || teams[0];
  const seed2 = teamMap[m4.t1] || teams[1];

  const buildMatchCard = (match, week, t1Fallback, t2Fallback, extraClass = '') => {
    const t1 = match.t1 ? teamMap[match.t1] : null;
    const t2 = match.t2 ? teamMap[match.t2] : null;
    const s1 = getScoreForRoster(weeklyMatchups, week, match.t1);
    const s2 = getScoreForRoster(weeklyMatchups, week, match.t2);

    const t1Win = Boolean(match.w && match.w === match.t1);
    const t2Win = Boolean(match.w && match.w === match.t2);
    const t1Lose = Boolean(match.l && match.l === match.t1);
    const t2Lose = Boolean(match.l && match.l === match.t2);

    return renderMatchBox(
      renderTeamSlot({ team: t1, score: s1, isWinner: t1Win, isLoser: t1Lose, tbdLabel: t1Fallback.label, tbdSub: t1Fallback.sub, highlightSeed: week === 16 && (match.m === 3 || match.m === 4) }),
      renderTeamSlot({ team: t2, score: s2, isWinner: t2Win, isLoser: t2Lose, tbdLabel: t2Fallback.label, tbdSub: t2Fallback.sub }),
      extraClass
    );
  };

  // Ronda 1 (Semana 15): BYE #1, M1 (#4 vs #5), BYE #2, M2 (#3 vs #6)
  const bye1Card = renderMatchBox(
    renderTeamSlot({ team: seed1, score: null, highlightSeed: true }),
    renderTeamSlot({ isBye: true }),
    'pb-match-bye'
  );
  const r1m1Card = buildMatchCard(m1, 15, { label: 'Sembrado #4', sub: 'Ronda 1' }, { label: 'Sembrado #5', sub: 'Ronda 1' });
  const bye2Card = renderMatchBox(
    renderTeamSlot({ team: seed2, score: null, highlightSeed: true }),
    renderTeamSlot({ isBye: true }),
    'pb-match-bye'
  );
  const r1m2Card = buildMatchCard(m2, 15, { label: 'Sembrado #6', sub: 'Ronda 1' }, { label: 'Sembrado #3', sub: 'Ronda 1' });

  // Ronda 2 (Semana 16 — Semifinales)
  const r2m3Card = buildMatchCard(m3, 16, { label: '#1 General', sub: 'Descanso R1' }, { label: 'TBD', sub: 'Ganador Ronda 1' });
  const r2m4Card = buildMatchCard(m4, 16, { label: '#2 General', sub: 'Descanso R1' }, { label: 'TBD', sub: 'Ganador Ronda 1' });

  // Gran Final (Semana 17)
  const finalCard = buildMatchCard(
    m6, 17,
    { label: 'TBD', sub: 'Ganador Semifinal 1' },
    { label: 'TBD', sub: 'Ganador Semifinal 2' },
    'pb-match-final'
  );

  // Partidos de Posición (5to y 3er Lugar)
  const fifthCard = buildMatchCard(m5, 16, { label: 'TBD', sub: 'Perdedor Ronda 1' }, { label: 'TBD', sub: 'Perdedor Ronda 1' });
  const thirdCard = buildMatchCard(m7, 17, { label: 'TBD', sub: 'Perdedor Ronda 2' }, { label: 'TBD', sub: 'Perdedor Ronda 2' });

  // ── TOILET BOWL (Losers Bracket — Los 6 de abajo) ──────────
  const l1 = byL[1] || { m: 1, r: 1, t1: 2, t2: 7, w: null, l: null };  // #9 Carlosso vs #8 Danbengoa
  const l2 = byL[2] || { m: 2, r: 1, t1: 8, t2: 6, w: null, l: null };  // #7 DonaldTrumpGoat vs #10 carloverditraconis
  const l3 = byL[3] || { m: 3, r: 2, t1: 4, t2: null, w: null, l: null }; // #12 Osante vs R1
  const l4 = byL[4] || { m: 4, r: 2, t1: 12, t2: null, w: null, l: null }; // #11 DaniAlva08 vs R1
  const l5 = byL[5] || { m: 5, r: 2, t1: null, t2: null, w: null, l: null, p: 5 };
  const l6 = byL[6] || { m: 6, r: 3, t1: null, t2: null, w: null, l: null, p: 1 };
  const l7 = byL[7] || { m: 7, r: 3, t1: null, t2: null, w: null, l: null, p: 3 };

  const seed12 = teamMap[l3.t1] || teams[11];
  const seed11 = teamMap[l4.t1] || teams[10];

  const lBye1Card = renderMatchBox(
    renderTeamSlot({ team: seed12, score: null }),
    renderTeamSlot({ isBye: true }),
    'pb-match-bye'
  );
  const lR1M1Card = buildMatchCard(l1, 15, { label: 'Sembrado #9', sub: 'Ronda 1' }, { label: 'Sembrado #8', sub: 'Ronda 1' });
  const lBye2Card = renderMatchBox(
    renderTeamSlot({ team: seed11, score: null }),
    renderTeamSlot({ isBye: true }),
    'pb-match-bye'
  );
  const lR1M2Card = buildMatchCard(l2, 15, { label: 'Sembrado #7', sub: 'Ronda 1' }, { label: 'Sembrado #10', sub: 'Ronda 1' });

  const lR2M3Card = buildMatchCard(l3, 16, { label: '#12 General', sub: 'Descanso R1' }, { label: 'TBD', sub: 'Avanza Ronda 1' });
  const lR2M4Card = buildMatchCard(l4, 16, { label: '#11 General', sub: 'Descanso R1' }, { label: 'TBD', sub: 'Avanza Ronda 1' });

  const toiletFinalCard = buildMatchCard(
    l6, 17,
    { label: 'TBD', sub: 'Finalista Toilet Bowl' },
    { label: 'TBD', sub: 'Finalista Toilet Bowl' },
    'pb-match-toilet'
  );
  const lFifthCard = buildMatchCard(l5, 16, { label: 'TBD', sub: 'Ronda 1' }, { label: 'TBD', sub: 'Ronda 1' });
  const lThirdCard = buildMatchCard(l7, 17, { label: 'TBD', sub: 'Ronda 2' }, { label: 'TBD', sub: 'Ronda 2' });

  const roundLabel = currentWeek >= 17 ? 'Gran Final • Semana 17'
    : currentWeek === 16 ? 'Semifinales • Semana 16'
    : 'Cuartos de Final • Semana 15';

  return `
  <!-- Header de Playoffs -->
  <div class="card mb-1" style="background: linear-gradient(135deg, rgba(245,158,11,.16) 0%, rgba(16,185,129,.10) 100%); border: 1px solid var(--c-border-gold); padding: 1.5rem;">
    <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap;">
      <div>
        <div style="font-size:.72rem; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--gold-lt); margin-bottom:.25rem;">
          🏆 Postemporada Oficial • The Gains League 2026
        </div>
        <h2 style="font-family:var(--font-head); font-size:1.65rem; color:#fff; text-transform:uppercase; letter-spacing:.02em; line-height:1.15;">
          Playoffs Bracket — Camino al Campeonato
        </h2>
        <p style="font-size:.86rem; color:var(--c-muted); margin-top:.35rem; max-width:640px; line-height:1.5;">
          Sincronizado en tiempo real con Sleeper. Los mejores 6 equipos compiten por la gloria, el trofeo y el premio de <strong>$2,700 MXN</strong>.
        </p>
      </div>
      <span style="background:rgba(245,158,11,.18); border:1px solid var(--c-border-gold); color:var(--gold-lt); font-family:var(--font-head); font-size:.95rem; padding:.45rem 1rem; border-radius:var(--r-pill); font-weight:700;">
        🔥 ${roundLabel}
      </span>
    </div>
  </div>

  <!-- Bracket Principal -->
  <div class="card pb-wrapper">
    <div class="pb-scroll">
      <div class="pb-tree">
        <!-- Columna 1: Ronda 1 (Semana 15) -->
        <div class="pb-col">
          <div class="pb-col-head">
            <div class="pb-round-title">RONDA 1</div>
            <div class="pb-round-sub">(Semana 15)</div>
          </div>
          <div class="pb-col-body pb-r1-body">
            <div class="pb-pair-group">
              ${bye1Card}
              ${r1m1Card}
            </div>
            <div class="pb-pair-group">
              ${bye2Card}
              ${r1m2Card}
            </div>
          </div>
        </div>

        <!-- Conectores R1 -> R2 -->
        <div class="pb-connectors pb-conn-r1">
          <div class="pb-fork"></div>
          <div class="pb-fork"></div>
        </div>

        <!-- Columna 2: Ronda 2 (Semana 16 - Semifinales) -->
        <div class="pb-col">
          <div class="pb-col-head">
            <div class="pb-round-title">SEMIFINALES</div>
            <div class="pb-round-sub">(Semana 16)</div>
          </div>
          <div class="pb-col-body pb-r2-body">
            ${r2m3Card}
            ${r2m4Card}
          </div>
        </div>

        <!-- Conectores R2 -> Final -->
        <div class="pb-connectors pb-conn-r2">
          <div class="pb-fork pb-fork-tall"></div>
        </div>

        <!-- Columna 3: Gran Final (Semana 17) -->
        <div class="pb-col">
          <div class="pb-col-head">
            <div class="pb-round-title pb-title-gold">🏆 GRAN FINAL</div>
            <div class="pb-round-sub">(Semana 17)</div>
          </div>
          <div class="pb-col-body pb-r3-body">
            ${finalCard}
          </div>
        </div>
      </div>

      <!-- Partidos por 5to y 3er Lugar -->
      <div class="pb-placement-row">
        <div class="pb-placement-col">
          <div class="pb-col-head">
            <div class="pb-round-title">5TO LUGAR</div>
            <div class="pb-round-sub">(Semana 16)</div>
          </div>
          ${fifthCard}
        </div>
        <div class="pb-placement-col">
          <div class="pb-col-head">
            <div class="pb-round-title">🥉 3ER LUGAR</div>
            <div class="pb-round-sub">(Semana 17)</div>
          </div>
          ${thirdCard}
        </div>
      </div>
    </div>
  </div>

  <!-- Header de Toilet Bowl (Consolación) -->
  <div class="card mb-1 mt-1" style="background: linear-gradient(135deg, rgba(239,68,68,.14) 0%, rgba(30,41,59,.45) 100%); border: 1px solid rgba(239,68,68,.32); padding: 1.35rem 1.5rem; margin-top: 1.75rem;">
    <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap;">
      <div>
        <div style="font-size:.72rem; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:#fca5a5; margin-bottom:.25rem;">
          🚽 Bracket de Consolación • Los 6 Eliminados
        </div>
        <h2 style="font-family:var(--font-head); font-size:1.45rem; color:#fff; text-transform:uppercase; letter-spacing:.02em; line-height:1.15;">
          Toilet Bowl — La Batalla por Evitar el Sótano
        </h2>
        <p style="font-size:.84rem; color:var(--c-muted); margin-top:.3rem; max-width:640px; line-height:1.5;">
          Aquí nadie se salva de la carrilla: los 6 equipos eliminados compiten por el honor y por no quedarse con la corona del último lugar.
        </p>
      </div>
      <span style="background:rgba(239,68,68,.15); border:1px solid rgba(239,68,68,.35); color:#fca5a5; font-family:var(--font-head); font-size:.88rem; padding:.4rem .95rem; border-radius:var(--r-pill); font-weight:700;">
        🤡 Zona de Consolación
      </span>
    </div>
  </div>

  <!-- Bracket Toilet Bowl -->
  <div class="card pb-wrapper pb-wrapper-toilet">
    <div class="pb-scroll">
      <div class="pb-tree">
        <!-- Columna 1: Ronda 1 -->
        <div class="pb-col">
          <div class="pb-col-head">
            <div class="pb-round-title">RONDA 1</div>
            <div class="pb-round-sub">(Semana 15)</div>
          </div>
          <div class="pb-col-body pb-r1-body">
            <div class="pb-pair-group">
              ${lBye1Card}
              ${lR1M1Card}
            </div>
            <div class="pb-pair-group">
              ${lBye2Card}
              ${lR1M2Card}
            </div>
          </div>
        </div>

        <!-- Conectores R1 -> R2 -->
        <div class="pb-connectors pb-conn-r1">
          <div class="pb-fork"></div>
          <div class="pb-fork"></div>
        </div>

        <!-- Columna 2: Ronda 2 -->
        <div class="pb-col">
          <div class="pb-col-head">
            <div class="pb-round-title">RONDA 2</div>
            <div class="pb-round-sub">(Semana 16)</div>
          </div>
          <div class="pb-col-body pb-r2-body">
            ${lR2M3Card}
            ${lR2M4Card}
          </div>
        </div>

        <!-- Conectores R2 -> Final -->
        <div class="pb-connectors pb-conn-r2">
          <div class="pb-fork pb-fork-tall"></div>
        </div>

        <!-- Columna 3: Final Toilet Bowl -->
        <div class="pb-col">
          <div class="pb-col-head">
            <div class="pb-round-title pb-title-red">🚽 TOILET BOWL</div>
            <div class="pb-round-sub">(Semana 17)</div>
          </div>
          <div class="pb-col-body pb-r3-body">
            ${toiletFinalCard}
          </div>
        </div>
      </div>

      <!-- Partidos de Posición Consolación -->
      <div class="pb-placement-row">
        <div class="pb-placement-col">
          <div class="pb-col-head">
            <div class="pb-round-title">7MO LUGAR</div>
            <div class="pb-round-sub">(Semana 16)</div>
          </div>
          ${lFifthCard}
        </div>
        <div class="pb-placement-col">
          <div class="pb-col-head">
            <div class="pb-round-title">9NO LUGAR</div>
            <div class="pb-round-sub">(Semana 17)</div>
          </div>
          ${lThirdCard}
        </div>
      </div>
    </div>
  </div>`;
}
