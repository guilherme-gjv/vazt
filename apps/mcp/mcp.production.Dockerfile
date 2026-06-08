FROM ghcr.io/apollographql/apollo-mcp-server:latest

LABEL org.opencontainers.image.title="desafiov3 MCP Server (Production)"
LABEL org.opencontainers.image.description="Apollo MCP Server for desafiov3 GraphQL API"
LABEL org.opencontainers.image.vendor="Apollo GraphQL"

COPY .apollo/mcp.production.yaml /mcp.yaml
COPY .apollo/operations /operations

EXPOSE 8000

CMD ["/mcp.yaml"]
