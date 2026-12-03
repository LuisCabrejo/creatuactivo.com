#!/bin/bash
# Bloquea el CLI de Vercel en esta carpeta (hook PreToolUse de Bash).
# creatuactivo.com se despliega por GitHub en el proyecto `creatuactivo-com`.
# Correr `vercel` aquí crea un proyecto duplicado `marketing` (14 ago y 16 oct 2026).
# Pasan solo los de lectura: `vercel ls` y `vercel inspect`.

cmd=$(jq -r '.tool_input.command // empty')
[ -z "$cmd" ] && exit 0

printf '%s\n' "$cmd" | sed -E 's/(&&|\|\||;|\|)/\
/g' | while IFS= read -r seg; do
  seg=$(printf '%s' "$seg" | sed -E \
    -e 's/^[[:space:]]*//' \
    -e 's/^([A-Za-z_][A-Za-z0-9_]*=[^[:space:]]*[[:space:]]+)*//' \
    -e 's/^(npx|bunx|pnpx|pnpm dlx|yarn dlx)([[:space:]]+(-y|--yes))?[[:space:]]+//')
  if printf '%s' "$seg" | grep -Eq '^([^[:space:]]*/)?vercel([[:space:]]|$)'; then
    sub=$(printf '%s' "$seg" | awk '{print $2}')
    case "$sub" in
      ls|list|inspect) ;;
      *)
        echo "Bloqueado: no se corre \`vercel\` en esta carpeta. creatuactivo.com se despliega por GitHub (proyecto creatuactivo-com); el CLI aquí crea un proyecto duplicado \`marketing\` (pasó el 14 ago y el 16 oct 2026). Para auditar, solo lectura: vercel ls / vercel inspect. Detalle en docs/claude/WEB_Y_OPERACION.md." >&2
        exit 2
        ;;
    esac
  fi
done
exit $?
