function App() {
  return (
    <div style={{
      fontFamily: "Arial",
      padding: "40px",
      textAlign: "center"
    }}>
      
      <h1
  style={{
    fontSize: "clamp(32px, 5vw, 60px)",
    lineHeight: "1.2",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: "20px",
  }}
>
  Surya Darshan Saving & Credit Co-Operative Ltd.
</h1>

      <p>
        Trusted banking and financial services for everyone.
      </p>

      <hr />

      <h2>Our Services</h2>

      <ul style={{
        listStyle: "none",
        padding: 0
      }}>
        <li>Account Opening</li>
        <li>Loan Assistance</li>
        <li>Customer Support</li>
      </ul>

      <hr />

      <h2>Contact Us</h2>

      <p>📞 +91 XXXXX XXXXX</p>
      <p>📧 example@gmail.com</p>

      <h2>Address</h2>

      <p>Birgunj, Nepal</p>

    </div>
  );
}

export default App;