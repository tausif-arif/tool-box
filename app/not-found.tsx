import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div style={{ maxWidth:500,margin:"0 auto",padding:"80px 20px",textAlign:"center" }}>
      <div style={{ width:64,height:64,borderRadius:20,background:"var(--bg-subtle)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px" }}>
        <SearchX size={28} color="var(--text-3)" />
      </div>
      <h1 className="font-display" style={{ fontSize:32,fontWeight:800,color:"var(--text-1)",marginBottom:10 }}>Page not found</h1>
      <p style={{ fontSize:15,color:"var(--text-2)",marginBottom:32,lineHeight:1.6 }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="btn btn-primary" style={{ fontSize:15,padding:"12px 28px",borderRadius:12 }}>
        Back to all tools
      </Link>
    </div>
  );
}
