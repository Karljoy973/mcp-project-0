import { MCPClient } from "./MCPClient.js";
import dotenv from "dotenv";
dotenv.config();
const main = async () => {
  if (process.argv.length < 3) {
    console.error(
      `Usage: node .\\build\\src\\index.js <path_to_server_script>`,
    );
    return;
  }
  const mcpClient = new MCPClient();
  try {
    await mcpClient.connectToServer(process.argv[2]);
    await mcpClient.chatLoop();
  } finally {
    await mcpClient.cleanup();
  }
};
main();
