import { ProxyAgent, setGlobalDispatcher } from "undici";
import "dotenv/config";

if (process.env.TG_PROXY) {
  setGlobalDispatcher(new ProxyAgent(process.env.TG_PROXY));

  console.log("Telegram через SOCKS5 proxy");
}
