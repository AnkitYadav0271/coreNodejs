import dns from "node:dns/promises";

(async () => {
  const result = await dns.lookup("google.com", 4);
  console.log(result);
})();
