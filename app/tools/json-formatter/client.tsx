"use client";
import { useState } from "react";
import { Braces, Copy, Check, Sparkles, Minimize2, AlertCircle } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

function highlight(json: string) {
  return json.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,m=>{
      let c="json-number";
      if(/^"/.test(m)) c=/:$/.test(m)?"json-key":"json-string";
      else if(/true|false/.test(m)) c="json-bool";
      else if(/null/.test(m)) c="json-null";
      return `<span class="${c}">${m}</span>`;
    });
}

export default function JSONClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);

  const isValid = () => { try { if(input.trim()) JSON.parse(input); return true; } catch { return false; } };

  const format = () => {
    try { setOutput(JSON.stringify(JSON.parse(input),null,2)); setError(""); setNotice(""); }
    catch(e:unknown) { setError(e instanceof Error?e.message:"Invalid JSON"); setOutput(""); }
  };
  const minify = () => {
    try { setOutput(JSON.stringify(JSON.parse(input))); setError(""); setNotice(""); }
    catch(e:unknown) { setError(e instanceof Error?e.message:"Invalid JSON"); setOutput(""); }
  };
  const validate = () => {
    try { JSON.parse(input); setNotice("✓ Valid JSON"); setError(""); }
    catch(e:unknown) { setError(e instanceof Error?e.message:"Invalid JSON"); setNotice(""); }
  };
  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),2000); };

  return (
    <div className="page-wide">
      <AdBanner slot="top" />
      <div className="tool-header">
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#ecfdf5",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <Braces size={20} color="#10b981" />
          </div>
          <h1>JSON Formatter</h1>
        </div>
        <p>Paste your JSON to format it nicely, minify it, or check if it is valid.</p>
      </div>

      {/* Actions */}
      <div style={{ display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center" }}>
        <button className="btn btn-primary" onClick={format} disabled={!input}><Sparkles size={14}/> Format</button>
        <button className="btn btn-secondary" onClick={minify} disabled={!input}><Minimize2 size={14}/> Minify</button>
        <button className="btn btn-secondary" onClick={validate} disabled={!input}><AlertCircle size={14}/> Validate</button>
        <button className="btn btn-ghost" onClick={()=>{setInput("");setOutput("");setError("");setNotice("");}}>Clear all</button>
        {input && (
          <div style={{ marginLeft:"auto" }}>
            <span className="tag" style={{ background:isValid()?"var(--green-bg)":"var(--red-bg)",color:isValid()?"var(--green)":"var(--red)" }}>
              {isValid()?"✓ Valid":"✗ Invalid"}
            </span>
          </div>
        )}
      </div>

      {(error||notice) && (
        <div style={{ padding:"12px 16px",background:notice?"var(--green-bg)":"var(--red-bg)",border:`1px solid ${notice?"rgba(61,153,112,0.2)":"rgba(217,90,74,0.2)"}`,borderRadius:12,color:notice?"var(--green)":"var(--red)",fontSize:13,fontFamily:"var(--font-mono)",marginBottom:16 }}>
          {error||notice}
        </div>
      )}

      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        <div>
          <span className="label">Input JSON</span>
          <textarea className="input" style={{ minHeight:380,fontSize:13 }}
            placeholder={'{\n  "hello": "world"\n}'} value={input}
            onChange={e=>{setInput(e.target.value);setError("");setNotice("");}} spellCheck={false} />
        </div>

        <div>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}>
            <span className="label" style={{ margin:0 }}>Output</span>
            {output && (
              <button onClick={copy} style={{ fontSize:12,color:copied?"var(--green)":"var(--text-3)",background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:4,fontWeight:600 }}>
                {copied?<><Check size={12}/>Copied!</>:<><Copy size={12}/>Copy</>}
              </button>
            )}
          </div>
          <div style={{ background:"var(--bg-subtle)",border:"1.5px solid var(--border)",borderRadius:10,minHeight:380,padding:14,overflow:"auto",fontFamily:"var(--font-mono)",fontSize:13,lineHeight:1.65 }}>
            {output
              ? <pre style={{ margin:0,whiteSpace:"pre-wrap",wordBreak:"break-all" }} dangerouslySetInnerHTML={{ __html:highlight(output) }} />
              : <span style={{ color:"var(--text-3)" }}>Formatted output will appear here…</span>
            }
          </div>
        </div>
      </div>

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("json-formatter")} />
    </div>
  );
}
