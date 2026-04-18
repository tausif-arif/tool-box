import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | ToolBox",
  description: "ToolBox privacy policy. We do not collect or store your personal data. All tools run in your browser.",
};

const sections = [
  {
    title: "What data do we collect?",
    content: "None. Every tool on ToolBox runs entirely in your browser using client-side JavaScript. Text you type, images you upload, and any other inputs are never sent to our servers."
  },
  {
    title: "Do you use cookies?",
    content: "We store one cookie: your theme preference (light or dark mode). That is it. We do not use tracking cookies or user profiling cookies of any kind."
  },
  {
    title: "What about advertising?",
    content: "ToolBox may display ads via Google AdSense to keep the service free. Google may use cookies to personalise ads based on your browsing history. You can opt out at Google's Ad Settings page (adssettings.google.com)."
  },
  {
    title: "Third-party services",
    content: "We use Google Fonts to load typefaces. This means your browser makes a request to Google's servers when you load the page. No personal data is included in that request beyond a standard browser request."
  },
  {
    title: "Changes to this policy",
    content: "If we update this policy we will change the date below. Continued use of ToolBox after changes means you accept the updated policy."
  },
  {
    title: "Contact",
    content: "Questions? Email us at hello@toolbox.app"
  },
];

export default function PrivacyPage() {
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "56px 20px 100px" }}>
      <h1 className="font-display" style={{ fontSize:36,fontWeight:800,color:"var(--text-1)",marginBottom:6 }}>Privacy Policy</h1>
      <p style={{ fontSize:13,color:"var(--text-3)",marginBottom:48 }}>
        Last updated: {new Date().toLocaleDateString("en-US",{ month:"long",day:"numeric",year:"numeric" })}
      </p>

      <div style={{ display:"flex",flexDirection:"column",gap:28 }}>
        {sections.map(s => (
          <div key={s.title}>
            <h2 className="font-display" style={{ fontSize:18,fontWeight:700,color:"var(--text-1)",marginBottom:8 }}>{s.title}</h2>
            <p style={{ fontSize:15,color:"var(--text-2)",lineHeight:1.7,margin:0 }}>{s.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
