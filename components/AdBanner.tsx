// AdSense Banner — uncomment the inner div when AdSense is approved
// Replace data-ad-* attributes with your actual AdSense values
export default function AdBanner({ slot = "top" }: { slot?: string }) {
  return (
    <div className="ad-slot" data-slot={slot}>
      {/*
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      */}
    </div>
  );
}
