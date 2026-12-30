#!/bin/bash
# Script de auditoria de jogos individuais
# Verifica referências externas, scripts remotos, analytics, tracking, iframes
# Uso: ./audit-game.sh <caminho-do-arquivo-html>

FILE="$1"
if [ ! -f "$FILE" ]; then
  echo "ERRO: Arquivo não encontrado: $FILE"
  exit 1
fi

echo "=== AUDITORIA: $FILE ==="
echo ""

# Verificar scripts externos
echo "--- Scripts externos ---"
grep -oE '<script[^>]+src=["\']([^"\']+)["\']' "$FILE" | while read -r line; do
  src=$(echo "$line" | grep -oE 'src=["\'][^"\']+["\']' | sed 's/src=["\']//;s/["\']$//')
  if echo "$src" | grep -qE '^https?://|^//'; then
    echo "EXTERNO: $src"
  else
    echo "LOCAL: $src"
  fi
done

# Verificar CSS externo
echo "--- CSS externo ---"
grep -oE '<link[^>]+href=["\']([^"\']+)["\']' "$FILE" | while read -r line; do
  href=$(echo "$line" | grep -oE 'href=["\'][^"\']+["\']' | sed 's/href=["\']//;s/["\']$//')
  if echo "$href" | grep -qE '^https?://|^//'; then
    echo "EXTERNO: $href"
  else
    echo "LOCAL: $href"
  fi
done

# Verificar iframes
echo "--- Iframes ---"
grep -c '<iframe' "$FILE" || echo "0 iframes"

# Verificar referências a analytics/tracking
echo "--- Analytics/Tracking ---"
grep -iE 'google-analytics|googletagmanager|facebook|twitter|doubleclick|analytics|gtag|fbq' "$FILE" || echo "Nenhum encontrado"

# Verificar fetch/XMLHttpRequest/API calls
echo "--- Chamadas de rede (fetch/XHR) ---"
grep -iE '\bfetch\b|\bXMLHttpRequest\b|\.ajax\b' "$FILE" || echo "Nenhum encontrado"

# Verificar postMessage
echo "--- postMessage ---"
grep -c 'postMessage' "$FILE" || echo "0"

# Verificar localStorage
echo "--- localStorage ---"
grep -c 'localStorage' "$FILE" || echo "0"

# Verificar tamanho do arquivo
echo "--- Tamanho ---"
wc -c "$FILE"

# Verificar linhas
echo "--- Linhas ---"
wc -l "$FILE"

echo "=== FIM DA AUDITORIA: $FILE ==="
