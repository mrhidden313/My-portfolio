import { PERSON_NAME } from "@/lib/site";

export function SiteSocialImage() {
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        alignItems: "center",
        background: "linear-gradient(135deg, #050806 0%, #0c1710 100%)",
        color: "#f7faf7",
        padding: "72px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          width: "560px",
          height: "560px",
          right: "-100px",
          top: "-180px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34,197,94,.24), rgba(34,197,94,0) 70%)",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", position: "relative", gap: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#22c55e", fontSize: "26px", fontWeight: 800, letterSpacing: "5px" }}>
          <span style={{ display: "flex", width: "18px", height: "18px", borderRadius: "50%", background: "#22c55e" }} />
          FKTECH
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: "72px", lineHeight: 1.08, fontWeight: 800, letterSpacing: "-3px" }}>
          <span>{PERSON_NAME}</span>
          <span style={{ color: "#22c55e" }}>Full-Stack Developer</span>
        </div>
        <div style={{ display: "flex", color: "#c2cec5", fontSize: "27px" }}>
          Websites · Web Apps · APIs · Automation
        </div>
      </div>
      <div style={{ display: "flex", position: "absolute", right: "72px", bottom: "54px", color: "#839589", fontSize: "19px", letterSpacing: "2px" }}>
        fktech.site
      </div>
    </div>
  );
}

