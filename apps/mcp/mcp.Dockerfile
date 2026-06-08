FROM ghcr.io/apollographql/apollo-mcp-server:latest

LABEL org.opencontainers.image.title="desafiov3-mcp-server MCP Server"
LABEL org.opencontainers.image.description="Apollo MCP Server for desafiov3 GraphQL API"

COPY .apollo/mcp.local.yaml /mcp.yaml

EXPOSE 8000

CMD ["/mcp.yaml"]
