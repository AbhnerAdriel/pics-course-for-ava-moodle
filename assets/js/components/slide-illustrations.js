// Desenhos de apoio aos slides. O texto ao lado fornece toda a informação;
// os SVGs ficam fora da árvore de acessibilidade e mantêm nitidez no PDF.
const drawings = {
    shield: `<path d="M48 13 74 24v20c0 18-12 31-26 39-14-8-26-21-26-39V24Z" fill="#fff"/>
        <path d="m35 46 9 9 19-22" stroke="#bb811d" stroke-width="4"/>`,
    evidence: `<path d="M23 80h53M31 70h35M46 55c-16-7-13-23-3-30M65 35c21 16 12 35-8 35M52 52h16"/>
        <path d="m43 16 9-6 18 27-9 6Z" fill="#fff"/><path d="m55 44 7 10M27 60h23"/>
        <circle cx="48" cy="63" r="5" fill="#bb811d" stroke="none"/>`,
    access: `<path d="M26 80V30l22-16 22 16v50M18 80h60M39 80V55h18v25" fill="#fff"/>
        <path d="M41 34h14m-7-7v14" stroke="#bb811d" stroke-width="3"/>
        <path d="M9 57h19m-6-6 6 6-6 6M87 57H68m6-6-6 6 6 6"/>`,
    training: `<path d="M13 43c13-5 24-4 35 3 11-7 22-8 35-3v35c-13-5-24-4-35 3-11-7-22-8-35-3Z" fill="#fff"/>
        <path d="M48 46v35M22 54l16 3m-16 7 16 3m20-10 16-3m-16 13 16-3"/>
        <path d="m27 22 21-10 21 10-21 10Zm8 5v9c8 5 18 5 26 0v-9M69 22v15" stroke="#bb811d"/>`,
    wholePerson: `<circle cx="48" cy="48" r="35" stroke-dasharray="4 6"/>
        <circle cx="48" cy="29" r="9" fill="#fff"/><path d="M30 76V58c0-11 8-16 18-16s18 5 18 16v18" fill="#fff"/>
        <path d="M48 64c-20-12-11-24 0-13 11-11 20 1 0 13Z" fill="#f5ead4" stroke="#bb811d"/>`,
    team: `<circle cx="48" cy="27" r="10" fill="#fff"/><circle cx="21" cy="40" r="8" fill="#fff"/><circle cx="75" cy="40" r="8" fill="#fff"/>
        <path d="M31 72V57c0-11 7-17 17-17s17 6 17 17v15M7 74V62c0-9 6-14 14-14h4m46 0h4c8 0 14 5 14 14v12"/>
        <path d="M16 82h64" stroke="#bb811d"/>`,
    growth: `<path d="M18 81h60M25 81V56h46v25M34 66h10m9 0h9" fill="#fff"/>
        <path d="M48 56V24c-16-12-26-8-27-7 0 19 11 26 27 22M48 35c1-19 13-25 28-24-1 18-11 29-28 24" fill="#edf1e8"/>
        <path d="m48 35 15-12M48 46 34 28" stroke="#bb811d"/>`,
    broadcast: `<path d="m15 42 43-19v48L15 57ZM15 42H8v15h7M27 62l6 19h12l-6-14" fill="#fff"/>
        <path d="M68 34c9 6 9 20 0 26M76 24c16 12 16 33 0 46" stroke="#bb811d"/>`,
    partnership: `<path d="m35 58-8 8c-15 15-34-5-19-20l18-18c9-9 18-7 24-1M61 38l8-8c15-15 34 5 19 20L70 68c-9 9-18 7-24 1" fill="#fff"/>
        <path d="m32 64 32-32" stroke="#bb811d" stroke-width="4"/>`,
    dialogue: `<path d="M12 16h53v36H35L20 64V52h-8Z" fill="#fff"/>
        <path d="M43 60h18l15 12V60h8V33H73M24 29h28M24 39h18"/>
        <circle cx="25" cy="79" r="6" fill="#f5ead4" stroke="#bb811d"/><circle cx="52" cy="79" r="6" fill="#f5ead4" stroke="#bb811d"/>`,
    supplies: `<rect x="17" y="30" width="35" height="51" rx="7" fill="#fff"/><path d="M23 30V19h23v11M24 47h21M24 65h12"/>
        <path d="M64 35h17v46H64ZM65 35l3-16h9l3 16" fill="#fff"/>
        <path d="M30 64c-1-15 7-19 16-20-1 12-6 19-16 20Zm0 0 11-13" stroke="#bb811d"/>`,
    evaluation: `<rect x="19" y="19" width="58" height="64" rx="5" fill="#fff"/><rect x="35" y="11" width="26" height="16" rx="4" fill="#f5ead4"/>
        <path d="M30 67V52m13 15V43m13 24V51M29 37l4 4 7-9" stroke="#bb811d"/><path d="M28 74h39M50 36h16"/>`,
    clinic: `<path d="M19 80V30h58v50M11 80h74M39 80V59h18v21" fill="#fff"/>
        <path d="M48 6v16M40 14h16M29 42h8m22 0h8M29 52h8m22 0h8" stroke="#bb811d"/>
        <path d="M9 65c-9-12-4-22 4-25 7 9 9 16 0 24v16M85 65c9-12 4-22-4-25-7 9-9 16 0 24v16"/>`,
    wellbeing: `<path d="M48 80C-9 46 18 9 48 34 78 9 105 46 48 80Z" fill="#fff"/>
        <path d="M48 65V44c1-13 10-19 22-18-1 14-9 22-22 22M48 57c-14 1-23-6-24-17 13-2 22 4 24 17" stroke="#bb811d"/>`,
    welcome: `<path d="M48 53c-31-18-17-43 0-26 17-17 31 8 0 26Z" fill="#f5ead4" stroke="#bb811d"/>
        <path d="M12 82V51c0-9 11-9 11 0v12l10 9M84 82V51c0-9-11-9-11 0v12L63 72M12 82h25c8 0 11-9 5-14L28 56c-6-5-13 3-8 8M84 82H59c-8 0-11-9-5-14l14-12c6-5 13 3 8 8" fill="#fff"/>`,
    mentalHealth: `<path d="M33 82V66c-16-12-18-32-6-45C44 3 73 14 73 39l9 16H69v15H56v12" fill="#fff"/>
        <path d="M47 56V32c-13-11-21-8-22-7 1 16 9 22 22 20M47 42c0-16 10-22 23-21-1 15-9 23-23 21M47 42l11-11" stroke="#bb811d"/>`,
    community: `<path d="M14 34C29 11 67 11 82 34M20 25l-6 9 10 1" stroke="#bb811d"/>
        <circle cx="48" cy="40" r="9" fill="#fff"/><circle cx="21" cy="52" r="7" fill="#fff"/><circle cx="75" cy="52" r="7" fill="#fff"/>
        <path d="M32 81V68c0-10 7-16 16-16s16 6 16 16v13M8 81v-9c0-9 5-13 13-13h4m46 0h4c8 0 13 4 13 13v9M32 72h32"/>`,
    harvest: `<circle cx="64" cy="26" r="12" fill="#f5ead4" stroke="#bb811d"/>
        <path d="M64 7v-4m0 46v-4M45 26h-4m46 0h-4M50 12l-3-3m34 34-3-3M78 12l3-3" stroke="#bb811d"/>
        <path d="M28 82V47c-1-14 8-21 20-20-1 16-9 24-20 24M28 67c-15 0-22-9-22-21 15 0 23 8 22 21m0-15 10-12M28 72 14 57M18 83h38"/>
        <path d="M70 65c-13 15-11 23 0 23 10 0 12-8 0-23Zm-11 22 23-24" stroke="#bb811d"/>`,
    plantParts: `<path d="M47 66V24M47 45c-16 0-23-9-22-21 15 0 23 9 22 21M47 57c16 0 24-8 24-21-15 0-23 8-24 21M16 67h64M47 67v21m0-10-15 9m15-13 15 13M39 69l-12 9m28-9 13 8"/>
        <path d="M47 12c-9-12-20 2-10 9-9 11 7 20 13 10 12 6 21-10 9-14 2-11-9-16-12-5Z" fill="#f5ead4" stroke="#bb811d"/>
        <circle cx="48" cy="21" r="4" fill="#fff"/>`,
    drying: `<path d="M10 26h76M25 26v13m23-13v13m23-13v13M21 38c-15 8-12 24-4 30 13-5 19-19 4-30ZM48 38c-15 8-12 24-4 30 13-5 19-19 4-30ZM75 38c-15 8-12 24-4 30 13-5 19-19 4-30Z" fill="#fff"/>
        <path d="M13 80h40c13 0 13-13 5-13m-38 20h56c11 0 13-11 6-13" stroke="#bb811d"/>`,
    infusion: `<path d="M17 43h48v23c0 12-11 19-24 19S17 78 17 66Zm48 5h8c17 0 15 22-8 22M12 87h65" fill="#fff"/>
        <path d="M25 38h32M29 30c-9-7 7-10 0-18m15 18c-9-7 7-10 0-18" stroke="#bb811d"/>
        <path d="M49 44v15m-8 0h17v16H41ZM22 54h12m-12 8h12"/>`,
    storage: `<rect x="24" y="12" width="48" height="12" rx="3" fill="#f5ead4" stroke="#bb811d"/>
        <path d="M29 24v9c-8 5-10 9-10 18v25c0 7 5 10 12 10h34c7 0 12-3 12-10V51c0-9-2-13-10-18v-9" fill="#fff"/>
        <rect x="27" y="48" width="42" height="24" rx="2"/><path d="M38 64c-1-10 6-15 18-13-2 11-7 15-18 13Zm0 0 13-9" stroke="#bb811d"/>`,
    plantRisks: `<path d="M25 80V46c-16-3-20-15-16-27 14 4 20 13 16 27m0 12c-1-17 9-27 25-28 0 18-9 28-25 28M15 82h28"/>
        <path d="m64 39 25 44H39Z" fill="#fff" stroke="#bb811d"/><path d="M64 55v13" stroke="#bb811d" stroke-width="4"/><circle cx="64" cy="76" r="2" fill="#bb811d" stroke="none"/>`,
    identification: `<circle cx="37" cy="35" r="23" fill="#fff"/><path d="m54 52 15 15M28 45c-1-16 7-24 22-25-1 16-9 26-22 25Zm0 0 15-17"/>
        <path d="m65 43 24 43H41Z" fill="#fff" stroke="#bb811d"/><path d="M65 57v13" stroke="#bb811d" stroke-width="4"/><circle cx="65" cy="78" r="2" fill="#bb811d" stroke="none"/>`,
    guidance: `<circle cx="47" cy="25" r="11" fill="#fff"/><path d="M25 80V62c0-15 9-23 22-23s22 8 22 23v18M38 42v12c0 14 18 14 18 0V42M34 70h16" fill="#fff"/>
        <path d="m70 54 18 8v12c0 9-7 16-18 21-11-5-18-12-18-21V62Z" fill="#fff" stroke="#bb811d"/>
        <path d="m62 74 5 5 10-12" stroke="#bb811d"/>`,
};

export function slideIllustration(name) {
    if (!drawings[name]) throw new Error(`Ilustração de slide desconhecida: ${name}`);
    return `<svg class="pics-slide-illustration" data-illustration="${name}" viewBox="0 0 96 96"
        width="96" height="96" fill="none" stroke="currentColor" stroke-width="2.4"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M14 27C21 8 51 3 74 20s24 48 3 61S22 91 12 70 6 46 14 27Z" fill="#e9eee3" stroke="none"/>
        ${drawings[name]}
    </svg>`;
}
