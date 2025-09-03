import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { server } from "./tools/main.js";

const main = async () => {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Weather MCP Server running on stdio");
};

main().catch((error) => {
  console.error(`Fatal Error in main() : ${error}`);
  process.exit(1);
});
