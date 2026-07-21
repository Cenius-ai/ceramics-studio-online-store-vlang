#!/usr/bin/env bash
cd "$(dirname "$0")"

# Helper: create an SVG with a colored shape and label
gen() {
  local name="$1" color="$2" shape="$3" label="$4"
  local svg=""
  case "$shape" in
    mug)
      svg='<rect x="40" y="35" width="40" height="50" rx="4" fill="'$color'"/><rect x="80" y="50" width="10" height="25" rx="3" fill="none" stroke="'$color'" stroke-width="3"/>'
      ;;
    bowl)
      svg='<ellipse cx="60" cy="65" rx="32" ry="20" fill="'$color'"/><ellipse cx="60" cy="65" rx="28" ry="16" fill="'$color'" opacity="0.6"/>'
      ;;
    vase)
      svg='<path d="M50 85 Q55 40 60 30 Q65 40 70 85 Z" fill="'$color'"/><rect x="56" y="25" width="8" height="8" rx="2" fill="'$color'"/>'
      ;;
    plate)
      svg='<ellipse cx="60" cy="60" rx="40" ry="12" fill="'$color'"/><ellipse cx="60" cy="60" rx="30" ry="8" fill="'$color'" opacity="0.5"/>'
      ;;
    teapot)
      svg='<ellipse cx="50" cy="55" rx="28" ry="24" fill="'$color'"/><rect x="78" y="45" width="10" height="4" rx="2" fill="'$color'"/><circle cx="50" cy="25" r="10" fill="'$color'" opacity="0.5"/><path d="M45 34 Q50 28 55 34" fill="'$color'" opacity="0.6"/>'
      ;;
    bowl-stack)
      svg='<ellipse cx="60" cy="45" rx="30" ry="10" fill="'$color'" opacity="0.4"/><ellipse cx="60" cy="50" rx="30" ry="10" fill="'$color'" opacity="0.5"/><ellipse cx="60" cy="58" rx="32" ry="12" fill="'$color'" opacity="0.7"/><ellipse cx="60" cy="65" rx="32" ry="12" fill="'$color'"/>'
      ;;
    tumblers)
      svg='<rect x="25" y="40" width="22" height="35" rx="3" fill="'$color'"/><rect x="52" y="35" width="22" height="40" rx="3" fill="'$color'" opacity="0.85"/><rect x="79" y="42" width="22" height="33" rx="3" fill="'$color'" opacity="0.7"/>'
      ;;
    pasta-bowl)
      svg='<ellipse cx="60" cy="62" rx="45" ry="18" fill="'$color'"/><ellipse cx="60" cy="60" rx="38" ry="14" fill="'$color'" opacity="0.5"/>'
      ;;
    plates-set)
      svg='<ellipse cx="35" cy="55" rx="22" ry="7" fill="'$color'" opacity="0.6"/><ellipse cx="50" cy="58" rx="24" ry="8" fill="'$color'" opacity="0.75"/><ellipse cx="38" cy="65" rx="28" ry="10" fill="'$color'"/>'
      ;;
    tapas)
      svg='<ellipse cx="20" cy="55" rx="14" ry="6" fill="'$color'" opacity="0.5"/><ellipse cx="45" cy="58" rx="14" ry="6" fill="'$color'" opacity="0.65"/><ellipse cx="70" cy="55" rx="14" ry="6" fill="'$color'" opacity="0.55"/><ellipse cx="33" cy="65" rx="14" ry="6" fill="'$color'" opacity="0.7"/><ellipse cx="58" cy="62" rx="14" ry="6" fill="'$color'" opacity="0.6"/><ellipse cx="46" cy="70" rx="14" ry="6" fill="'$color'"/>'
      ;;
    charger)
      svg='<ellipse cx="60" cy="60" rx="48" ry="16" fill="'$color'"/><ellipse cx="60" cy="58" rx="38" ry="12" fill="'$color'" opacity="0.4"/>'
      ;;
    kyusu)
      svg='<ellipse cx="55" cy="52" rx="24" ry="22" fill="'$color'"/><path d="M35 52 L25 52" stroke="'$color'" stroke-width="4" stroke-linecap="round"/><circle cx="55" cy="30" r="8" fill="'$color'" opacity="0.5"/>'
      ;;
    gaiwan)
      svg='<ellipse cx="60" cy="60" rx="16" ry="10" fill="'$color'"/><ellipse cx="60" cy="48" rx="16" ry="8" fill="'$color'" opacity="0.6"/><circle cx="60" cy="44" r="4" fill="'$color'" opacity="0.4"/>'
      ;;
    *)
      svg='<rect x="30" y="30" width="60" height="60" rx="8" fill="'$color'"/>'
      ;;
  esac
  echo '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100" width="400" height="333">
    <rect width="120" height="100" fill="#f5fbfe"/>
    '$svg'
    <text x="60" y="95" text-anchor="middle" font-family="Mulish,sans-serif" font-size="9" fill="#5a666a">'"$label"'</text>
  </svg>' > "${name}.svg"
}

gen "ocean-glaze-mug"       "#0a8a9e" mug "Ocean Glaze Mug"
gen "speckled-stone-mug"    "#8b7355" mug "Speckled Stone Mug"
gen "matte-black-tumbler"   "#2a2a2a" tumblers "Matte Black Tumbler"
gen "sunrise-gradient-mug"  "#d4956a" mug "Sunrise Gradient Mug"
gen "ripple-rim-bowl"       "#c8d9d5" bowl "Ripple Rim Bowl"
gen "copper-drip-bowl"      "#b87351" bowl "Copper Drip Bowl"
gen "nesting-breakfast-bowls" "#c4a882" bowl-stack "Nesting Bowls"
gen "shino-pasta-bowl"      "#d4956a" pasta-bowl "Shino Pasta Bowl"
gen "tall-curved-vase"      "#7a9a7a" vase "Tall Curved Vase"
gen "bud-vase-trio"         "#5a9e9e" vase "Bud Vase Trio"
gen "textured-cylinder-vase" "#b8956a" vase "Textured Vase"
gen "dinner-plate-set"      "#e8ddd0" plates-set "Dinner Plate Set"
gen "tapas-plates"          "#c9b896" tapas "Tapas Plates"
gen "charger-plate"         "#3a3a3a" charger "Charger Plate"
gen "round-bellied-teapot"  "#c4956a" teapot "Round Bellied Teapot"
gen "side-handle-kyusu"     "#3a3a3a" kyusu "Side-Handle Kyusu"
gen "mini-gaiwan"           "#8aba9a" gaiwan "Mini Gaiwan"

echo "Generated $(ls *.svg | wc -l) SVG images."
