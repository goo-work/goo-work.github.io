// Smooth vector game scenery; no pixel grid or external assets.
export default function GameLandscape({ children, compact = false }) {
  return (
    <svg className={`game-landscape ${compact ? "game-map-mobile" : "game-map-desktop"}`} viewBox={compact ? "490 230 830 530" : "0 0 1440 760"} fill="none" aria-hidden={children ? undefined : true} role={children ? "group" : undefined} aria-label={children ? "블로그 지도" : undefined} preserveAspectRatio="xMidYMax meet">
      <path fill="#d9e8dc" d="M0 0h1440v760H0z" />
      <circle cx="1090" cy="175" r="79" fill="#fff2bd" />
      <circle cx="1090" cy="175" r="108" stroke="#fff2bd" strokeOpacity=".4" strokeWidth="2" />
      <g fill="#f7f7df" className="game-clouds">
        <path d="M750 134c0-18 15-30 32-26 14-33 59-25 63 5 22-7 40 5 40 21H750Z" />
        <path d="M1190 257c-2-22 23-34 40-24 10-30 52-30 65-1 22-11 44 8 41 25h-146Z" />
        <path d="M365 276c0-20 23-27 34-18 15-28 51-17 53 7 19-4 31 4 33 11H365Z" />
      </g>
      <path d="M0 400 100 322 200 367 330 251 465 409 605 304 742 375 890 234 1061 395 1217 306 1440 393V760H0Z" fill="#b1ccc0" />
      <path d="m284 293 46-42 65 77-58-25-30 10Z M852 274l38-40 66 63-48-13-19 13Z" fill="#e8eee0" />
      <path d="M0 467c147-105 261 9 435-32s255-80 409-24 353-69 596-11v360H0Z" fill="#88afa0" />
      <path d="M0 585c163-137 376-52 527-99 169-53 336-18 423-13 191 11 307-43 490 43v244H0Z" fill="#517e70" />
      <path d="M442 760c-2-86 165-151 282-156 96-4 177 16 250-20 103-50 160-23 259-11 85 11 161-16 207-29v216H442Z" fill="#315b50" />
      <path d="M742 760c-61-63 10-93 140-124 132-32 96-47 55-59" stroke="#acbc94" strokeWidth="37" />
      <path d="M941 568c-40-21-117-31-171-23l-1-92c104-35 246-19 322 26l-11 70c-50 21-96 22-139 19Z" fill="#49644e" />
      <path d="M754 455c91-48 257-32 346 22-60 59-256 59-346-22Z" fill="#a7bb78" />
      <path d="m794 476 26 41 33-8 16 28 32-20 46 35 52-13 35 10 42-41" stroke="#77935f" strokeWidth="5" strokeLinejoin="round" />
      <g className="game-house">
        <path d="m881 335 107-18 1 133-107 26-56-35v-89Z" fill="#eadab4" />
        <path d="m881 355 107-19v114l-107 26Z" fill="#d2be8f" />
        <path d="m818 352 62-85 65 72-65 20Z" fill="#38524c" />
        <path d="m880 267 111-14 57 69-103 17Z" fill="#4d7261" />
        <path d="m894 274 48 51m-22-54 48 50m-20-55 48 50m-20-55 48 51" stroke="#76937b" strokeWidth="3" />
        <path d="M943 275v-43l20-3v47" fill="#ad9a77" />
        <path d="m844 390 22 7v47l-22-12Z" fill="#446153" />
        <path d="m918 370 41-8v34l-41 9Z" fill="#ffdd82" stroke="#796e50" strokeWidth="5" />
        <path d="m939 368 1 34m-20-15 39-9" stroke="#796e50" strokeWidth="3" />
        <path d="m841 448 30 12-9 9-32-13Z" fill="#8b9671" />
      </g>
      <g fill="#254f46">
        <path d="m1161 261-48 109h24l-38 75h126l-39-75h25Z" />
        <path d="m1229 335-33 73h17l-28 54h90l-30-54h18Z" />
        <path d="m687 363-31 71h16l-29 50h91l-30-50h17Z" />
      </g>
      <path d="M1162 429v78m68-57v48m-543-26v27" stroke="#725e48" strokeWidth="12" />
      <g className="game-character">
        <ellipse cx="1014" cy="523" rx="22" ry="7" fill="#38554b" fillOpacity=".35" />
        <path d="m1006 508-2 14m18-15 4 14" stroke="#314c49" strokeWidth="9" strokeLinecap="round" />
        <path d="M997 480c-9 11-4 29 4 32h24c11-15 5-26-3-33Z" fill="#d38050" />
        <rect x="989" y="484" width="13" height="22" rx="5" fill="#b8a77c" />
        <circle cx="1012" cy="467" r="17" fill="#edd9ac" />
        <path d="M993 466c-2-29 37-30 38-4l-38 4Z" fill="#375a51" />
        <path d="m989 467 48-5" stroke="#375a51" strokeWidth="7" strokeLinecap="round" />
        <circle cx="1022" cy="472" r="2" fill="#314c49" />
        <path d="m1026 490 13 8" stroke="#edd9ac" strokeWidth="8" strokeLinecap="round" />
        <path d="m1041 485-3 40" stroke="#725e48" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g stroke="#c7ce97" strokeWidth="3" strokeLinecap="round">
        <path d="m1133 571 4-11m-4 11-8-6m91 99 6-13m-6 13-7-5m-550 6 6-12m-6 12-7-4" />
      </g>
      <g fill="#e8cc7d"><circle cx="792" cy="550" r="4"/><circle cx="1110" cy="523" r="4"/><circle cx="1172" cy="618" r="4"/></g>
      <path d="M0 690c99-27 150 21 232 12 86-10 163-54 256-6l43 64H0Z" fill="#284e43" />
      <g fill="#365f4c"><ellipse cx="107" cy="704" rx="74" ry="46"/><ellipse cx="204" cy="731" rx="81" ry="43"/><ellipse cx="1352" cy="739" rx="118" ry="68"/></g>
      <g stroke="#fff8dc" strokeWidth="2" strokeLinecap="round" opacity=".8"><path d="m1248 139 5-5 5 5m-61 28 6-5 6 5"/></g>
      {children}
    </svg>
  );
}
