#!/bin/sh
# Configuration automatique de SonarQube (executee par le service "sonar-init").
# - change le mot de passe admin par defaut
# - cree le Quality Gate du projet et le definit par defaut
# - genere un token d'analyse et l'ecrit dans /secrets/sonar_token (lu par Jenkins)
# Le script peut etre relance sans danger : il ne refait que ce qui manque.
set -eu

SONAR_URL="${SONAR_URL:-http://sonarqube:9000}"
NEW_PASS="${SONAR_ADMIN_PASSWORD:?SONAR_ADMIN_PASSWORD manquant dans infra/.env}"
GATE_NAME="VolunteerConnect-Gate"
TOKEN_FILE="/secrets/sonar_token"
AUTH="admin:${NEW_PASS}"

api() { curl -sSf -u "$AUTH" "$@"; }

echo ">> Attente de SonarQube (peut prendre 1 a 3 minutes)..."
i=0
until curl -s "$SONAR_URL/api/system/status" | grep -q '"status":"UP"'; do
  i=$((i + 1))
  [ "$i" -le 120 ] || { echo "ERREUR: SonarQube n'est pas demarre apres 10 minutes"; exit 1; }
  sleep 5
done
echo ">> SonarQube est pret"

# 1. Mot de passe admin
if curl -s -u "$AUTH" "$SONAR_URL/api/authentication/validate" | grep -q '"valid":true'; then
  echo ">> Mot de passe admin deja configure"
else
  echo ">> Changement du mot de passe admin par defaut"
  curl -sSf -u "admin:admin" -X POST "$SONAR_URL/api/users/change_password" \
    --data-urlencode "login=admin" \
    --data-urlencode "previousPassword=admin" \
    --data-urlencode "password=$NEW_PASS" >/dev/null
fi

# 2. Quality Gate
add_condition() {
  api -X POST "$SONAR_URL/api/qualitygates/create_condition" \
    --data-urlencode "gateName=$GATE_NAME" \
    --data-urlencode "metric=$1" \
    --data-urlencode "op=$2" \
    --data-urlencode "error=$3" >/dev/null
}

if api "$SONAR_URL/api/qualitygates/list" | grep -q "\"name\":\"$GATE_NAME\""; then
  echo ">> Quality Gate $GATE_NAME existe deja"
else
  echo ">> Creation du Quality Gate $GATE_NAME"
  api -X POST "$SONAR_URL/api/qualitygates/create" --data-urlencode "name=$GATE_NAME" >/dev/null
  add_condition new_coverage LT 50
  add_condition new_duplicated_lines_density GT 3
  add_condition new_security_rating GT 1
  add_condition new_reliability_rating GT 1
  add_condition new_maintainability_rating GT 1
fi
api -X POST "$SONAR_URL/api/qualitygates/set_as_default" --data-urlencode "name=$GATE_NAME" >/dev/null
echo ">> Quality Gate $GATE_NAME defini par defaut"

# 3. Token d'analyse pour Jenkins
token_ok=false
if [ -s "$TOKEN_FILE" ]; then
  if curl -s -u "$(cat "$TOKEN_FILE"):" "$SONAR_URL/api/authentication/validate" | grep -q '"valid":true'; then
    token_ok=true
  fi
fi

if [ "$token_ok" = true ]; then
  echo ">> Token Jenkins deja present et valide"
else
  echo ">> Generation du token Jenkins"
  api -X POST "$SONAR_URL/api/user_tokens/revoke" --data-urlencode "name=jenkins" >/dev/null 2>&1 || true
  TOKEN="$(api -X POST "$SONAR_URL/api/user_tokens/generate" \
    --data-urlencode "name=jenkins" \
    --data-urlencode "type=GLOBAL_ANALYSIS_TOKEN" | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')"
  [ -n "$TOKEN" ] || { echo "ERREUR: token non genere"; exit 1; }
  printf '%s' "$TOKEN" > "$TOKEN_FILE"
  chmod 644 "$TOKEN_FILE"
  echo ">> Token ecrit dans $TOKEN_FILE"
fi

echo ">> Configuration SonarQube terminee"