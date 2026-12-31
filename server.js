// Serves the app and answers questions. The API key stays here and never reaches the browser.
const http = require("http"), fs = require("fs"), path = require("path");
const { GUIDES, CRISIS, rules } = require("./public/guides.js");

const PORT = process.env.PORT || 3000;
const KEY = process.env.ANTHROPIC_API_KEY;
const BASE = process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com";
const MODEL = process.env.MODEL || "claude-sonnet-5-6";
const LIMIT = Number(process.env.REQUESTS_PER_MINUTE || 30);   // for the whole app, to cap spend
const FILES = { "/": ["index.html","text/html"], "/index.html": ["index.html","text/html"], "/guides.js": ["guides.js","text/javascript"] };
let windowStart = 0, used = 0;

const send = (res, code, body, type="application/json") => {
  res.writeHead(code, {"content-type": type+"; charset=utf-8"});
  res.end(type==="application/json" ? JSON.stringify(body) : body);
};

async function ask({guide, question, history}){
  const messages = [];
  for(const t of (Array.isArray(history) ? history.slice(-4) : []))
    messages.push({role:"user", content:String(t.q).slice(0,1500)}, {role:"assistant", content:JSON.stringify(t.r).slice(0,4000)});
  messages.push({role:"user", content:question});
  const r = await fetch(BASE+"/v1/messages", {method:"POST",
    headers:{"content-type":"application/json", "x-api-key":KEY, "anthropic-version":"2023-06-01"},
    body:JSON.stringify({model:MODEL, max_tokens:2000, system:rules(guide), messages}),
    signal:AbortSignal.timeout(60000)});
  if(!r.ok) throw new Error("model request failed: "+r.status);
  const text = (await r.json()).content.filter(c => c.type==="text").map(c => c.text).join("");
  return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}")+1));
}

http.createServer((req,res) => {
  const url = req.url.split("?")[0];
  if(url==="/health") return send(res,200,{ok:true});
  if(req.method==="GET" && Object.hasOwn(FILES,url)){
    const [file,type] = FILES[url];
    return send(res,200,fs.readFileSync(path.join(__dirname,"public",file)),type);
  }
  if(req.method!=="POST" || url!=="/api/ask") return send(res,404,{error:"not found"});
  let body = "";
  req.setEncoding("utf8");
  req.on("data", d => { body += d; if(body.length>50000) req.destroy(); });
  req.on("end", async () => {
    let q;
    try{ q = JSON.parse(body); }catch{ return send(res,400,{error:"bad request"}); }
    if(!q || !Object.hasOwn(GUIDES,q.guide) || typeof q.question!=="string" || !q.question.trim() || q.question.length>1500)
      return send(res,400,{error:"bad request"});
    if(CRISIS.test(q.question)) return send(res,200,{crisis:true});
    if(!KEY) return send(res,503,{error:"no API key configured"});
    if(Date.now()-windowStart > 60000){ windowStart = Date.now(); used = 0; }
    if(++used > LIMIT) return send(res,429,{error:"busy"});
    try{ send(res,200,await ask(q)); }
    catch(e){ console.error(e.message); send(res,502,{error:"could not answer"}); }   // questions are never logged
  });
}).listen(PORT, () => console.log("Listening on "+PORT));
