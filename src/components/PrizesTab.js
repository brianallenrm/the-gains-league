/**
 * Prizes & Payment Tab Component (The Gains League 2026)
 */

export function renderPrizesTab(teams = [], league = {}, isPreDraft = false, weeklyMatchups = {}) {
  const teamMap = Object.fromEntries(teams.map(t => [t.rosterId, t]));

  return `
  <!-- Header de Premios -->
  <div class="card mb-1" style="background: linear-gradient(135deg, rgba(245,158,11,.15) 0%, rgba(16,185,129,.1) 100%); border: 1px solid var(--c-border-gold); padding: 1.5rem;">
    <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap;">
      <div>
        <div style="font-size:.72rem; font-weight:700; text-transform:uppercase; letter-spacing:.06em; color:var(--gold-lt); margin-bottom:.25rem;">
          💰 Bolsa Oficial • The Gains League 2026
        </div>
        <h2 style="font-family:var(--font-head); font-size:1.6rem; color:#fff; text-transform:uppercase; letter-spacing:.02em; line-height:1.15;">
          Premios, Castigos &amp; Datos de Pago
        </h2>
        <p style="font-size:.86rem; color:var(--c-muted); margin-top:.35rem; max-width:640px; line-height:1.5;">
          Bolsa acumulada de <strong>$7,200 MXN</strong>. ¡Se completó la temporada regular! Se repartieron los <strong>$4,200 MXN</strong> de las 14 semanas y ahora se disputan los <strong>$2,700 MXN del Gran Campeón</strong> en Playoffs.
        </p>
      </div>
      <div style="display:flex; flex-direction:column; gap:.5rem; align-items:flex-end;">
        <span style="background:rgba(245,158,11,.18); border:1px solid var(--c-border-gold); color:var(--gold-lt); font-family:var(--font-head); font-size:1.25rem; padding:.5rem 1.1rem; border-radius:var(--r-sm); font-weight:700;">
          💵 Bolsa: $7,200 MXN
        </span>
      </div>
    </div>
  </div>

  <!-- Desglose de la Bolsa -->
  <div class="prize-banner mb-1">
    <div class="prize-box weekly">
      <div class="prize-label">Premio Semanal (14 Semanas)</div>
      <div class="prize-amount">$300 <span style="font-size:1rem; font-weight:400; color:var(--c-muted);">/ sem</span></div>
      <div class="prize-desc">$4,200 MXN en total ($4,200 ya repartidos en las 14 semanas regulares). ¡Fase regular completada!</div>
    </div>
    <div class="prize-box champ">
      <div class="prize-label">Gran Campeón 🏆</div>
      <div class="prize-amount">$2,700 <span style="font-size:1rem; font-weight:400; color:var(--c-muted);">MXN</span></div>
      <div class="prize-desc">El ganador de la Gran Final se lleva la gloria, el trofeo y $2,700 en efectivo.</div>
    </div>
    <div class="prize-box total">
      <div class="prize-label">Subcampeón &amp; 3er Lugar</div>
      <div class="prize-amount">Honor &amp; Trofeo</div>
      <div class="prize-desc">Reconocimiento eterno en el muro de honor de The Gains League.</div>
    </div>
  </div>

  <!-- Podio de Premios Semana 14 (Última Concluida) -->
  <div class="card mb-1">
    <div class="section-head">
      <div>
        <div class="section-title">🥇 Resultados de la Semana 14 (Cierre Regular)</div>
        <p style="color:var(--c-muted); font-size:.82rem; margin-top:.2rem;">
          Último ganador semanal de los $300 MXN de la temporada regular y el sótano del cierre.
        </p>
      </div>
      <span class="section-badge">Semana 14 Oficial</span>
    </div>

    <div class="awards-row mb-1">
      <div class="award-card gold">
        <div class="award-chip">
          <span class="award-chip-icon">🥇</span>
          <div>
            <div class="award-chip-label">Mister Olympia • Semana 14</div>
            <div class="award-chip-sub">¡Emi69Hb cierra en llamas con 181.54 FPs, gana sus segundos $300 MXN ($600 acumulados)!</div>
          </div>
        </div>
        <div class="award-body">
          <img class="award-avatar" src="${teamMap[11]?.avatar || '/logo.jpg'}" alt="" onerror="this.src='/logo.jpg'">
          <div class="award-team">
            <div class="award-team-name">${teamMap[11]?.teamName || 'Emi69Hb'}</div>
            <div class="award-mgr">${teamMap[11]?.displayName || 'Emi69Hb'}</div>
          </div>
          <div class="award-metric">
            <div class="award-metric-val">181.54</div>
            <div class="award-metric-lbl">Puntos FPs</div>
          </div>
        </div>
      </div>

      <div class="award-card red">
        <div class="award-chip">
          <span class="award-chip-icon">🤡</span>
          <div>
            <div class="award-chip-label">Se Saltó Día de Pierna • Semana 14</div>
            <div class="award-chip-sub">Menor puntaje de la jornada</div>
          </div>
        </div>
        <div class="award-body">
          <img class="award-avatar" src="${teamMap[12]?.avatar || '/logo.jpg'}" alt="" onerror="this.src='/logo.jpg'">
          <div class="award-team">
            <div class="award-team-name">${teamMap[12]?.teamName || 'DaniAlva08'}</div>
            <div class="award-mgr">${teamMap[12]?.displayName || 'DaniAlva08'}</div>
          </div>
          <div class="award-metric">
            <div class="award-metric-val">46.20</div>
            <div class="award-metric-lbl">Puntos FPs</div>
          </div>
        </div>
        <div class="punishment-banner">
          🤡 <strong>La Humillación Semanal:</strong> DaniAlva08 repite en el sótano por segunda semana al hilo con solo 46.20 FPs frente a Carlosso en el cierre regular. ¡A aguantar la carrilla en WhatsApp! 📉😂
        </div>
      </div>
    </div>
  </div>

  <!-- Historial de Ganadores Semanales ($300 MXN) -->
  <div class="card mb-1">
    <div class="section-head">
      <div>
        <div class="section-title">📜 Historial de Ganadores Semanales ($300 MXN) &amp; El Sótano</div>
        <p style="color:var(--c-muted); font-size:.82rem; margin-top:.2rem;">
          Registro oficial completo de las 14 semanas de temporada regular: ganadores de $300 MXN y el sótano semanal.
        </p>
      </div>
      <span class="section-badge">$4,200 MXN Repartidos (100%)</span>
    </div>

    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Semana</th>
            <th>🥇 Mister Olympia ($300 MXN)</th>
            <th class="num text-center">Pts Ganador</th>
            <th>🤡 Se Saltó Pierna (El Sótano)</th>
            <th class="num text-center">Pts Sótano</th>
            <th class="text-center">Estado Premio</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 1</td>
            <td>
              <strong style="color:#fff;">MALIK BUSINESS</strong> <span style="color:var(--c-muted); font-size:.8rem;">(mariobarbieri)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">184.46 FPs</td>
            <td>
              <span style="color:#f87171;">carloverditraconis</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">91.80 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 2</td>
            <td>
              <strong style="color:#fff;">Emi69Hb</strong> <span style="color:var(--c-muted); font-size:.8rem;">(Emi69Hb)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">167.22 FPs</td>
            <td>
              <span style="color:#f87171;">MALIK BUSINESS</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">68.92 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 3</td>
            <td>
              <strong style="color:#fff;">SanzFC</strong> <span style="color:var(--c-muted); font-size:.8rem;">(SanzFC)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">190.48 FPs</td>
            <td>
              <span style="color:#f87171;">MALIK BUSINESS</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">90.70 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 4</td>
            <td>
              <strong style="color:#fff;">SanzFC</strong> <span style="color:var(--c-muted); font-size:.8rem;">(SanzFC)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">198.52 FPs</td>
            <td>
              <span style="color:#f87171;">Carlosso</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">97.32 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 5</td>
            <td>
              <strong style="color:#fff;">Bowers Rangers</strong> <span style="color:var(--c-muted); font-size:.8rem;">(brianallenrm)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">188.54 FPs</td>
            <td>
              <span style="color:#f87171;">Carlosso</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">70.40 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 6</td>
            <td>
              <strong style="color:#fff;">MALIK BUSINESS</strong> <span style="color:var(--c-muted); font-size:.8rem;">(elchebu)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">161.66 FPs</td>
            <td>
              <span style="color:#f87171;">DaniAlva08</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">73.02 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 7</td>
            <td>
              <strong style="color:#fff;">SanzFC</strong> <span style="color:var(--c-muted); font-size:.8rem;">(SanzFC)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">162.92 FPs</td>
            <td>
              <span style="color:#f87171;">Carlosso</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">54.42 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 8</td>
            <td>
              <strong style="color:#fff;">SanzFC</strong> <span style="color:var(--c-muted); font-size:.8rem;">(SanzFC)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">168.42 FPs</td>
            <td>
              <span style="color:#f87171;">carloverditraconis</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">78.38 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 9</td>
            <td>
              <strong style="color:#fff;">SanzFC</strong> <span style="color:var(--c-muted); font-size:.8rem;">(SanzFC)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">188.98 FPs</td>
            <td>
              <span style="color:#f87171;">DaniAlva08</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">88.20 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 10</td>
            <td>
              <strong style="color:#fff;">Bowers Rangers</strong> <span style="color:var(--c-muted); font-size:.8rem;">(brianallenrm)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">184.02 FPs</td>
            <td>
              <span style="color:#f87171;">Osante</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">45.82 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 11</td>
            <td>
              <strong style="color:#fff;">Cee Dee’z Nuts</strong> <span style="color:var(--c-muted); font-size:.8rem;">(channels98)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">176.86 FPs</td>
            <td>
              <span style="color:#f87171;">Osante</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">65.70 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 12</td>
            <td>
              <strong style="color:#fff;">Cee Dee’z Nuts</strong> <span style="color:var(--c-muted); font-size:.8rem;">(channels98)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">181.52 FPs</td>
            <td>
              <span style="color:#f87171;">Osante</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">45.66 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 13</td>
            <td>
              <strong style="color:#fff;">carloverditraconis</strong> <span style="color:var(--c-muted); font-size:.8rem;">(carloverditraconis)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">161.28 FPs</td>
            <td>
              <span style="color:#f87171;">DaniAlva08</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">58.80 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr>
            <td style="font-weight:700; color:var(--gold-lt);">Semana 14</td>
            <td>
              <strong style="color:#fff;">Emi69Hb</strong> <span style="color:var(--c-muted); font-size:.8rem;">(Emi69Hb)</span>
            </td>
            <td class="num text-center" style="color:#34d399; font-weight:700;">181.54 FPs</td>
            <td>
              <span style="color:#f87171;">DaniAlva08</span>
            </td>
            <td class="num text-center" style="color:var(--c-muted);">46.20 FPs</td>
            <td class="text-center"><span style="background:rgba(16,185,129,.15); color:#34d399; padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">✅ $300 Asignados</span></td>
          </tr>
          <tr style="background:rgba(245,158,11,.08);">
            <td style="font-weight:700; color:var(--gold-lt);">🏆 Playoffs</td>
            <td colspan="4" style="text-align:center; font-weight:600; color:var(--gold-lt);">Semanas 15–17 • Gran Premio de $2,700 MXN al Campeón de la Liga</td>
            <td class="text-center"><span style="background:rgba(245,158,11,.2); color:var(--gold-lt); padding:.15rem .45rem; border-radius:var(--r-pill); font-size:.75rem; font-weight:700;">🔥 En Juego</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Datos de Depósito / Transferencia -->
  <section class="payment-section" style="padding:0; margin-bottom:1.5rem;">
    <div class="payment-main-card">
      <div class="payment-card-header">
        <div class="payment-badge-top">
          <span class="dot-pulse" style="background:#38bdf8;"></span>
          Cuota Oficial de Inscripción • $600 MXN
        </div>
        <h2 class="payment-header-title">💳 Datos para Depósito / Transferencia</h2>
        <p class="payment-header-sub">
          La cuota por mánager es de <strong>$600 MXN</strong>. Recuerden que <strong>pueden ir abonando conforme se acomoden</strong>. Al realizar cualquier pago o abono, por favor <strong>envía tu captura de comprobante por WhatsApp a Brian</strong>.
        </p>
      </div>

      <div class="payment-details-grid">
        <!-- Datos de la cuenta -->
        <div class="payment-account-meta">
          <div class="meta-item">
            <span class="meta-lbl">Titular de la Cuenta:</span>
            <span class="meta-val" style="color:var(--gold-lt); font-size:1rem;">Brian Allen Rivera</span>
          </div>
          <div class="meta-item">
            <span class="meta-lbl">Banco / Institución:</span>
            <span class="meta-val highlight-bank">Mercado Pago</span>
          </div>
          <div class="meta-item">
            <span class="meta-lbl">Comprobante:</span>
            <span class="meta-val">Enviar captura a Brian por WhatsApp 📲</span>
          </div>
        </div>

        <!-- Tarjetas con botón copiar -->
        <div class="payment-cards-column">
          <!-- CLABE -->
          <div class="pay-box">
            <div class="pay-box-info">
              <span class="pay-box-lbl">CLABE Interbancaria (Transferencias SPEI)</span>
              <span class="pay-box-num">722969010537245844</span>
            </div>
            <button class="btn-copy-inline" data-copy="722969010537245844" title="Copiar CLABE">
              📋 Copiar
            </button>
          </div>

          <!-- Tarjeta Débito -->
          <div class="pay-box">
            <div class="pay-box-info">
              <span class="pay-box-lbl">Tarjeta Debit Mastercard® (Depósito OXXO / 7-Eleven / App)</span>
              <span class="pay-box-num">5428 7801 8665 9777</span>
            </div>
            <button class="btn-copy-inline" data-copy="5428780186659777" title="Copiar Tarjeta">
              📋 Copiar
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}
