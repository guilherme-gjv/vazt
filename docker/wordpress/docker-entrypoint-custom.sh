#!/bin/bash
set -eo pipefail

# ──────────────────────────────────────────────────────────────
# Entrypoint customizado do WordPress
#
# Responsabilidades:
#   1. Delegar a cópia do core + geração do wp-config.php ao entrypoint oficial
#   2. Aguardar o banco de dados ficar disponível
#   3. Aguardar o wp-config.php existir DE FATO (corrige o "wp-config not found")
#   4. Provisionar WordPress + plugins de forma idempotente
#   5. Encaminhar sinais para o Apache (shutdown limpo no `docker stop`)
# ──────────────────────────────────────────────────────────────

WP_PATH="/var/www/html"

# Variáveis obrigatórias: sem elas o entrypoint oficial NÃO gera o wp-config.php
: "${WORDPRESS_DB_HOST:?WORDPRESS_DB_HOST não definido}"
: "${WORDPRESS_DB_USER:?WORDPRESS_DB_USER não definido}"
: "${WORDPRESS_DB_PASSWORD:?WORDPRESS_DB_PASSWORD não definido}"

# Config do admin (defaults pra dev — sobrescreva por env em produção)
WP_URL="${WORDPRESS_URL:-http://localhost:8080}"
WP_TITLE="${WP_SITE_TITLE:-Meu WP}"
WP_ADMIN_USER="${WP_ADMIN_USER:-admin}"
WP_ADMIN_PASSWORD="${WP_ADMIN_PASSWORD:-admin}"
WP_ADMIN_EMAIL="${WP_ADMIN_EMAIL:-admin@example.com}"

# wp-cli sempre com --allow-root (rodamos como root no container)
wp() { command wp --allow-root "$@"; }
log() { echo "$(date '+%H:%M:%S') $*"; }

# ── 1. Sobe o entrypoint oficial em background ──────────────────
# Ele copia o core de /usr/src/wordpress, gera o wp-config.php a partir das
# WORDPRESS_* e inicia o Apache.
log "🚀 Iniciando entrypoint oficial + Apache..."
docker-entrypoint.sh apache2-foreground &
APACHE_PID=$!

# Encaminha SIGTERM/SIGINT para o Apache (docker stop limpo)
term_handler() {
  log "🛑 Encerrando Apache (pid $APACHE_PID)..."
  kill -TERM "$APACHE_PID" 2>/dev/null || true
  wait "$APACHE_PID" 2>/dev/null || true
  exit 0
}
trap term_handler SIGTERM SIGINT

# ── 2. Aguarda o banco ──────────────────────────────────────────
if echo "$WORDPRESS_DB_HOST" | grep -q ":"; then
  DB_HOST="${WORDPRESS_DB_HOST%%:*}"
  DB_PORT="${WORDPRESS_DB_HOST##*:}"
else
  DB_HOST="$WORDPRESS_DB_HOST"
  DB_PORT="3306"
fi

log "🔍 Aguardando MySQL em ${DB_HOST}:${DB_PORT} (user: ${WORDPRESS_DB_USER})..."
db_ready() {
  mysql -h "$DB_HOST" -P "$DB_PORT" \
        -u"$WORDPRESS_DB_USER" -p"$WORDPRESS_DB_PASSWORD" \
        --skip-ssl -e "SELECT 1" >/dev/null 2>&1 \
  || mysql -h "$DB_HOST" -P "$DB_PORT" \
        -u"$WORDPRESS_DB_USER" -p"$WORDPRESS_DB_PASSWORD" \
        -e "SELECT 1" >/dev/null 2>&1
}
until db_ready; do
  log "⏳ Banco ainda não disponível..."
  sleep 2
done
log "✅ Banco disponível!"

# ── 3. Aguarda o wp-config.php (A CORREÇÃO do bug) ──────────────
# NÃO usar "wp core version" como gate: ele passa assim que o CORE é copiado,
# enquanto o wp-config.php só é gerado DEPOIS pelo entrypoint oficial.
# Por isso o "wp core is-installed" corria na frente e dava "wp-config not found".
cd "$WP_PATH"
log "⏳ Aguardando wp-config.php ser gerado..."
until [ -s "$WP_PATH/wp-config.php" ]; do
  sleep 1
done
log "✅ wp-config.php presente!"

# Confirma que o WP realmente boota com a config gerada
until wp core version >/dev/null 2>&1; do
  log "⏳ Aguardando WordPress bootar..."
  sleep 2
done
log "✅ WordPress carregado!"

# ── 4. Instala o WordPress (idempotente) ────────────────────────
if ! wp core is-installed; then
  log "🚀 Instalando WordPress..."
  wp core install \
    --url="$WP_URL" \
    --title="$WP_TITLE" \
    --admin_user="$WP_ADMIN_USER" \
    --admin_password="$WP_ADMIN_PASSWORD" \
    --admin_email="$WP_ADMIN_EMAIL" \
    --skip-email
  log "✅ WordPress instalado!"
else
  log "ℹ️  WordPress já instalado, pulando."
fi

# ── 5. Plugins (idempotente) ────────────────────────────────────
install_plugin () {            # repositório oficial do WordPress.org
  local slug="$1"
  if wp plugin is-installed "$slug"; then
    log "ℹ️  Plugin já instalado: $slug"
  else
    log "🔌 Instalando plugin: $slug"
    wp plugin install "$slug" --activate
  fi
}

install_plugin_from_git () {   # via git clone
  local repo_url="$1" slug="$2"
  local dest="$WP_PATH/wp-content/plugins/$slug"
  if [ -d "$dest" ]; then
    log "ℹ️  Plugin já instalado (git): $slug"
  else
    log "🔌 Clonando plugin: $slug"
    git clone --depth 1 "$repo_url" "$dest"
  fi
  wp plugin activate "$slug" || true
}

install_plugin_from_fs () {    # copiado de um diretório local (ex.: /tmp/plugins)
  local src="$1" slug="$2"
  local dest="$WP_PATH/wp-content/plugins/$slug"
  if [ -d "$dest" ]; then
    log "ℹ️  Plugin já instalado (fs): $slug"
  else
    log "🔌 Copiando plugin local: $slug"
    cp -R "$src" "$dest"
  fi
  wp plugin activate "$slug" || true
}

log "🔌 Verificando plugins..."
install_plugin wp-graphql
install_plugin advanced-custom-fields
install_plugin wpgraphql-acf
install_plugin polylang
install_plugin reading-time-wp

install_plugin_from_git https://github.com/valu-digital/wp-graphql-polylang.git          wp-graphql-polylang
install_plugin_from_git https://github.com/valu-digital/wp-graphql-offset-pagination.git wp-graphql-offset-pagination
install_plugin_from_git https://github.com/m-muhsin/wp-graphql-reading-time              wp-graphql-reading-time
install_plugin_from_git https://github.com/wp-graphql/wp-graphql-jwt-authentication      wp-graphql-jwt-authentication
install_plugin_from_git https://github.com/Manuel-Antunes/wp-graphql-federations         wp-graphql-federations

install_plugin_from_fs /tmp/plugins/custom-wp-graphql-acf custom-wp-graphql-acf
log "✅ Plugins prontos!"

# ── 6. Ajustes finais ───────────────────────────────────────────
log "🔑 Garantindo capability manage_categories para o papel 'author'..."
wp cap add author manage_categories || true

DESIRED_PERMALINK="/%postname%/"
if [ "$(wp option get permalink_structure 2>/dev/null || true)" != "$DESIRED_PERMALINK" ]; then
  log "🔗 Ajustando permalink para $DESIRED_PERMALINK..."
  wp rewrite structure "$DESIRED_PERMALINK" --hard
  wp rewrite flush --hard
else
  log "ℹ️  Permalink já está em $DESIRED_PERMALINK"
fi

log "🎉 Provisionamento concluído. Apache no comando."

# ── 7. Fica preso ao Apache (mantém o container vivo) ───────────
wait "$APACHE_PID"
