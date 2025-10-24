export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #e0f2ff, #f4f9ff)",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        color: "#1a1a1a",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          width: "90%",
          maxWidth: "400px",
          textAlign: "center",
          border: "1px solid #e5e7eb",
        }}
      >
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "700",
            marginBottom: "10px",
            color: "#2563eb",
          }}
        >
          Welcome
        </h1>

        <p style={{ marginBottom: "20px", color: "#4b5563" }}>Start here:</p>

        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          <li style={{ marginBottom: "12px" }}>
            <a
              href="/signup"
              style={{
                display: "block",
                padding: "10px 0",
                backgroundColor: "#2563eb",
                color: "#fff",
                fontWeight: "600",
                borderRadius: "8px",
                textDecoration: "none",
                transition: "all 0.3s",
              }}
            >
              Sign Up
            </a>
          </li>
          <li>
            <a
              href="/login"
              style={{
                display: "block",
                padding: "10px 0",
                backgroundColor: "#f3f4f6",
                color: "#111827",
                fontWeight: "600",
                borderRadius: "8px",
                textDecoration: "none",
                transition: "all 0.3s",
              }}
            >
              Login
            </a>
          </li>
        </ul>

        <p style={{ marginTop: "24px", fontSize: "12px", color: "#9ca3af" }}>
          &copy; {new Date().getFullYear()} MyExam App
        </p>
      </div>
    </div>
  );
}
