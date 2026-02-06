import { useState } from "react";

const numbers = {
  india: [
    "+91 80 4001 5501", "+91 80 4001 5502", "+91 80 4001 5503", "+91 80 4001 5504",
    "+91 22 4001 7821", "+91 22 4001 7822", "+91 22 4001 7823", "+91 22 4001 7824",
    "+91 80 4001 5505", "+91 22 4001 7825", "+91 80 4001 5506", "+91 22 4001 7826",
  ],
  usa: {
    tollFree: ["+1 800-555-0147", "+1 888-555-0193", "+1 877-555-0261", "+1 866-555-0384", "+1 855-555-0429", "+1 800-555-0518"],
    longCode: {
      "New York": ["+1 212-555-0134", "+1 212-555-0187", "+1 718-555-0243", "+1 917-555-0312"],
      "California": ["+1 415-555-0156", "+1 310-555-0278", "+1 650-555-0391", "+1 408-555-0423"],
      "Texas": ["+1 214-555-0167", "+1 512-555-0289", "+1 713-555-0345", "+1 469-555-0412"],
      "Florida": ["+1 305-555-0198", "+1 407-555-0234", "+1 813-555-0367"],
      "Illinois": ["+1 312-555-0145", "+1 773-555-0278", "+1 630-555-0389"],
      "Washington": ["+1 206-555-0156", "+1 253-555-0234", "+1 425-555-0378"],
    }
  }
};

const Badge = ({ text, color }) => (
  <span style={{
    padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600,
    background: color === "yellow" ? "#FEF3C7" : color === "green" ? "#D1FAE5" : "#E0E7FF",
    color: color === "yellow" ? "#92400E" : color === "green" ? "#065F46" : "#3730A3",
  }}>{text}</span>
);

const Btn = ({ children, onClick, variant = "primary", disabled, style = {} }) => {
  const base = {
    padding: "10px 24px", borderRadius: 8, border: "none", cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: 600, fontSize: 14, transition: "all 0.2s", opacity: disabled ? 0.5 : 1, ...style,
  };
  const styles = {
    primary: { ...base, background: "linear-gradient(135deg, #4F46E5, #7C3AED)", color: "#fff" },
    secondary: { ...base, background: "#F3F4F6", color: "#374151", border: "1px solid #D1D5DB" },
    success: { ...base, background: "#10B981", color: "#fff" },
    buy: { ...base, background: "#4F46E5", color: "#fff", padding: "6px 16px", fontSize: 13 },
    ghost: { ...base, background: "transparent", color: "#6B7280", padding: "6px 12px" },
  };
  return <button style={styles[variant]} onClick={onClick} disabled={disabled}>{children}</button>;
};

const Card = ({ children, style = {} }) => (
  <div style={{
    background: "#fff", borderRadius: 16, padding: 32, boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
    border: "1px solid #E5E7EB", ...style,
  }}>{children}</div>
);

export default function App() {
  const [page, setPage] = useState("country");
  const [country, setCountry] = useState(null);
  const [gstFile, setGstFile] = useState(null);
  const [coiFile, setCoiFile] = useState(null);
  const [kycStatus, setKycStatus] = useState("pending");
  const [usaType, setUsaType] = useState(null);
  const [usaRegion, setUsaRegion] = useState("");
  const [bought, setBought] = useState({});
  const [refreshing, setRefreshing] = useState(false);

  const reset = () => {
    setPage("country"); setCountry(null); setGstFile(null); setCoiFile(null);
    setKycStatus("pending"); setUsaType(null); setUsaRegion(""); setBought({});
  };

  const handleBuy = (num) => {
    setBought(p => ({ ...p, [num]: true }));
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => { setKycStatus("confirmed"); setRefreshing(false); }, 800);
  };

  const NumberList = ({ nums, title }) => (
    <div style={{ marginTop: 24 }}>
      {title && <h3 style={{ fontSize: 16, fontWeight: 600, color: "#374151", marginBottom: 12 }}>{title}</h3>}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {nums.map(n => (
          <div key={n} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "14px 20px", background: bought[n] ? "#F0FDF4" : "#F9FAFB",
            borderRadius: 10, border: `1px solid ${bought[n] ? "#BBF7D0" : "#E5E7EB"}`,
            transition: "all 0.2s",
          }}>
            <span style={{ fontFamily: "'SF Mono', 'Fira Code', monospace", fontSize: 15, fontWeight: 500, color: "#1F2937", letterSpacing: 0.5 }}>{n}</span>
            {bought[n] ? (
              <Badge text="✓ Purchased" color="green" />
            ) : (
              <Btn variant="buy" onClick={() => handleBuy(n)}>Buy</Btn>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const header = (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontWeight: 800, fontSize: 18,
        }}>P</div>
        <span style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>Plivo</span>
        <span style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 500, marginLeft: 4 }}>Number Store</span>
      </div>
      {page !== "country" && (
        <Btn variant="ghost" onClick={reset}>← Back to Start</Btn>
      )}
    </div>
  );

  const stepIndicator = (steps, current) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 28 }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 700,
            background: i <= current ? "#4F46E5" : "#E5E7EB",
            color: i <= current ? "#fff" : "#9CA3AF",
          }}>{i + 1}</div>
          <span style={{ fontSize: 13, fontWeight: i === current ? 600 : 400, color: i === current ? "#111827" : "#9CA3AF" }}>{s}</span>
          {i < steps.length - 1 && <div style={{ width: 32, height: 2, background: i < current ? "#4F46E5" : "#E5E7EB", borderRadius: 1 }} />}
        </div>
      ))}
    </div>
  );

  const FileInput = ({ label, file, onSet }) => (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 8 }}>{label}</label>
      <div
        onClick={() => onSet(label)}
        style={{
          border: `2px dashed ${file ? "#10B981" : "#D1D5DB"}`, borderRadius: 12, padding: 24,
          textAlign: "center", cursor: "pointer", background: file ? "#F0FDF4" : "#FAFAFA",
          transition: "all 0.2s",
        }}
      >
        {file ? (
          <div style={{ color: "#065F46", fontWeight: 500 }}>
            <span style={{ fontSize: 20 }}>✓</span>
            <div style={{ fontSize: 14, marginTop: 4 }}>{file}.pdf uploaded</div>
          </div>
        ) : (
          <div style={{ color: "#9CA3AF" }}>
            <div style={{ fontSize: 28, marginBottom: 4 }}>📄</div>
            <div style={{ fontSize: 14 }}>Click to upload</div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #F5F3FF 0%, #EEF2FF 50%, #F0FDFA 100%)",
      padding: "40px 20px", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        {header}

        {/* Country Selection */}
        {page === "country" && (
          <Card>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: "#111827", marginBottom: 4 }}>Get a Phone Number</h2>
            <p style={{ color: "#6B7280", marginBottom: 28, fontSize: 15 }}>Select the country for your new number</p>
            <div style={{ display: "flex", gap: 16 }}>
              {[
                { id: "india", flag: "🇮🇳", name: "India", desc: "KYC required" },
                { id: "usa", flag: "🇺🇸", name: "United States", desc: "No KYC needed" },
              ].map(c => (
                <div key={c.id} onClick={() => { setCountry(c.id); setPage(c.id === "india" ? "india-kyc" : "usa-type"); }}
                  style={{
                    flex: 1, padding: 28, borderRadius: 14, border: "2px solid #E5E7EB",
                    cursor: "pointer", textAlign: "center", transition: "all 0.2s",
                    background: "#FAFAFA",
                  }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = "#4F46E5"; e.currentTarget.style.background = "#EEF2FF"; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = "#E5E7EB"; e.currentTarget.style.background = "#FAFAFA"; }}
                >
                  <div style={{ fontSize: 48, marginBottom: 12 }}>{c.flag}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>{c.name}</div>
                  <div style={{ fontSize: 13, color: "#9CA3AF", marginTop: 4 }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* India KYC Form */}
        {page === "india-kyc" && (
          <Card>
            {stepIndicator(["KYC Documents", "Verification", "Buy Number"], 0)}
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#111827", marginBottom: 4 }}>🇮🇳 India — KYC Verification</h2>
            <p style={{ color: "#6B7280", marginBottom: 24, fontSize: 14 }}>Upload required documents to proceed with number purchase</p>
            <FileInput label="GST Certificate" file={gstFile} onSet={setGstFile} />
            <FileInput label="Certificate of Incorporation" file={coiFile} onSet={setCoiFile} />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
              <Btn onClick={() => setPage("india-status")} disabled={!gstFile || !coiFile}>Submit for Verification</Btn>
            </div>
          </Card>
        )}

        {/* India KYC Status */}
        {page === "india-status" && (
          <Card>
            {stepIndicator(["KYC Documents", "Verification", "Buy Number"], kycStatus === "confirmed" ? 2 : 1)}
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#111827", marginBottom: 20 }}>KYC Verification Status</h2>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: 20, borderRadius: 12,
              background: kycStatus === "confirmed" ? "#F0FDF4" : "#FFFBEB",
              border: `1px solid ${kycStatus === "confirmed" ? "#BBF7D0" : "#FDE68A"}`,
              marginBottom: 24,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: "#6B7280" }}>KYC Status:</span>
                <Badge text={kycStatus === "confirmed" ? "✓ Confirmed" : "⏳ Pending"} color={kycStatus === "confirmed" ? "green" : "yellow"} />
              </div>
              {kycStatus !== "confirmed" && (
                <button onClick={handleRefresh} disabled={refreshing} style={{
                  background: "none", border: "1px solid #D1D5DB", borderRadius: 8, padding: "6px 14px",
                  cursor: "pointer", fontSize: 13, fontWeight: 500, color: "#374151",
                  display: "flex", alignItems: "center", gap: 6,
                }}>
                  <span style={{ display: "inline-block", animation: refreshing ? "spin 0.8s linear infinite" : "none" }}>🔄</span>
                  {refreshing ? "Checking..." : "Refresh"}
                </button>
              )}
            </div>
            {kycStatus === "confirmed" && (
              <>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "#111827", marginBottom: 4 }}>Available Indian Numbers</h3>
                <p style={{ fontSize: 13, color: "#9CA3AF", marginBottom: 8 }}>Select numbers to purchase for your account</p>
                <NumberList nums={numbers.india} />
              </>
            )}
            {kycStatus !== "confirmed" && (
              <p style={{ fontSize: 14, color: "#9CA3AF", textAlign: "center" }}>
                Your documents are being reviewed. Click refresh to check the latest status.
              </p>
            )}
          </Card>
        )}

        {/* USA Number Type */}
        {page === "usa-type" && (
          <Card>
            {stepIndicator(["Number Type", "Select Number"], 0)}
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#111827", marginBottom: 4 }}>🇺🇸 United States</h2>
            <p style={{ color: "#6B7280", marginBottom: 28, fontSize: 14 }}>Choose the type of number you'd like to purchase</p>
            <div style={{ display: "flex", gap: 16 }}>
              {[
                { id: "tollFree", icon: "📞", name: "Toll-Free", desc: "800, 888, 877 numbers" },
                { id: "longCode", icon: "📱", name: "Long Code", desc: "Local area code numbers" },
              ].map(t => (
                <div key={t.id}
                  onClick={() => { setUsaType(t.id); setPage(t.id === "tollFree" ? "usa-toll-free" : "usa-long-code"); }}
                  style={{
                    flex: 1, padding: 28, borderRadius: 14, border: "2px solid #E5E7EB",
                    cursor: "pointer", textAlign: "center", transition: "all 0.2s", background: "#FAFAFA",
                  }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = "#4F46E5"; e.currentTarget.style.background = "#EEF2FF"; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = "#E5E7EB"; e.currentTarget.style.background = "#FAFAFA"; }}
                >
                  <div style={{ fontSize: 40, marginBottom: 12 }}>{t.icon}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: "#9CA3AF", marginTop: 4 }}>{t.desc}</div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* USA Toll-Free */}
        {page === "usa-toll-free" && (
          <Card>
            {stepIndicator(["Number Type", "Select Number"], 1)}
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#111827", marginBottom: 4 }}>🇺🇸 Toll-Free Numbers</h2>
            <p style={{ color: "#6B7280", marginBottom: 8, fontSize: 14 }}>Available toll-free numbers for purchase</p>
            <NumberList nums={numbers.usa.tollFree} />
          </Card>
        )}

        {/* USA Long Code */}
        {page === "usa-long-code" && (
          <Card>
            {stepIndicator(["Number Type", "Select Region", "Select Number"], usaRegion ? 2 : 1)}
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#111827", marginBottom: 4 }}>🇺🇸 Long Code Numbers</h2>
            <p style={{ color: "#6B7280", marginBottom: 20, fontSize: 14 }}>Select a region to view available numbers</p>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Region</label>
              <select value={usaRegion} onChange={e => setUsaRegion(e.target.value)} style={{
                width: "100%", padding: "12px 16px", borderRadius: 10, border: "1px solid #D1D5DB",
                fontSize: 15, color: "#111827", background: "#fff", cursor: "pointer", outline: "none",
                appearance: "auto",
              }}>
                <option value="">Choose a region...</option>
                {Object.keys(numbers.usa.longCode).map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            {usaRegion && <NumberList nums={numbers.usa.longCode[usaRegion]} title={`📍 ${usaRegion}`} />}
          </Card>
        )}

        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}