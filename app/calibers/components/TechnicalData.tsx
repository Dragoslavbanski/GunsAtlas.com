
type TechnicalDataProps = {
  title: string;
  data: [string, string][];
  language?: "bg" | "en";
  note?: string;
};

export default function TechnicalData({
  title,
  data,
  language = "bg",
  note,
}: TechnicalDataProps) {
  const heading =
    language === "en"
      ? `TECHNICAL DATA FOR ${title}`
      : `ТЕХНИЧЕСКИ ДАННИ НА ${title}`;

  return (
    <div
      style={{
        width: "65%",
        margin: "50px auto 0 auto",
        padding: "9px 26px",
        border: "1px solid #d8b84c",
        borderRadius: "6px",
        backgroundColor: "#111",
        color: "#f0f0f0",
      }}
    >
      <h3
        style={{
          margin: "0 0 24px 0",
          paddingBottom: "14px",
          textAlign: "center",
          color: "#d8b84c",
          borderBottom: "1px solid #444",
          fontSize: "24px",
        }}
      >
        {heading}
      </h3>

      <div
        style={{
          width: "65%",
          margin: "0 auto",
        }}
      >
        {data.map(([label, value]) => (
          <div
            key={label}
            style={{
              display: "grid",
              gridTemplateColumns: "45% 50%",
              gap: "20px",
              padding: "9px 4px",
              borderBottom: "1px solid #2f2f2f",
            }}
          >
            <span
              style={{
                color: "#cfcfcf",
                fontWeight: 600,
              }}
            >
              {label}
            </span>

            <strong
              style={{
                color: "#ffffff",
                fontWeight: 600,
                textAlign: "right",
              }}
            >
              {value}
            </strong>
          </div>
        ))}
      </div>

      {note && (
        <p
          style={{
            width: "90%",
            margin: "18px auto 10px auto",
            color: "#aaa",
            fontSize: "13px",
            lineHeight: 1.6,
          }}
        >
          {note}
        </p>
      )}
    </div>
  );
}
