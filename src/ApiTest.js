import React, { useState } from "react";

export default function ApiTest() {
  const [step, setStep] = useState(1);


  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [step1Loading, setStep1Loading] = useState(false);
  const [step1Error, setStep1Error] = useState(null);
  const [step1Response, setStep1Response] = useState(null);

  const [codeInput, setCodeInput] = useState("");
  const [step2Loading, setStep2Loading] = useState(false);
  const [step2Error, setStep2Error] = useState(null);
  const [step2Response, setStep2Response] = useState(null);

  const [idInput, setIdInput] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [step3Loading, setStep3Loading] = useState(false);
  const [step3Error, setStep3Error] = useState(null);
  const [step3Response, setStep3Response] = useState(null);

  const [step4Loading, setStep4Loading] = useState(false);
  const [step4Error, setStep4Error] = useState(null);
  const [step4Response, setStep4Response] = useState(null);

  const [deleteId, setDeleteId] = useState("");
  const [step5Loading, setStep5Loading] = useState(false);
  const [step5Error, setStep5Error] = useState(null);
  const [step5Response, setStep5Response] = useState(null);
  const [showStep5Message, setShowStep5Message] = useState(false);

  const API_URL = "https://fordemo-ot4j.onrender.com/users";

  // Step handlers
  const handleStep1 = async (e) => {
    e.preventDefault();
    setStep1Loading(true);
    setStep1Error(null);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      setStep1Response(data);
      setStep(2);
    } catch (err) {
      setStep1Error(err.message);
    } finally {
      setStep1Loading(false);
    }
  };

  const handleStep2 = async (e) => {
    e.preventDefault();
    setStep2Loading(true);
    setStep2Error(null);
    try {
      const res = await fetch(`${API_URL}/${codeInput}`);
      if (!res.ok) throw new Error(`Invalid code (HTTP ${res.status})`);
      const data = await res.json();
      setStep2Response(data);
      setStep(3);
    } catch (err) {
      setStep2Error(err.message);
    } finally {
      setStep2Loading(false);
    }
  };

  const handleStep3 = async (e) => {
    e.preventDefault();
    setStep3Loading(true);
    setStep3Error(null);
    try {
      const res = await fetch(`${API_URL}/${idInput}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: newUsername }),
      });
      const data = await res.json();
      setStep3Response(data);
      setStep(4);
    } catch (err) {
      setStep3Error(err.message);
    } finally {
      setStep3Loading(false);
    }
  };

  const handleStep4 = async () => {
    setStep4Loading(true);
    setStep4Error(null);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setStep4Response(data);
    } catch (err) {
      setStep4Error(err.message);
    } finally {
      setStep4Loading(false);
    }
  };

  const handleStep5 = async (e) => {
    e.preventDefault();
    setStep5Loading(true);
    setStep5Error(null);
    try {
      const res = await fetch(`${API_URL}/${deleteId}`, { method: "DELETE" });
      const data = await res.json();
      setStep5Response(data);
      setShowStep5Message(true); 
    } catch (err) {
      setStep5Error(err.message);
    } finally {
      setStep5Loading(false);
    }
  };

  // Styles
  const container = { maxWidth: 600, margin: "50px auto", padding: 20, fontFamily: "Arial, sans-serif" };
  const card = { padding: 25, borderRadius: 12, boxShadow: "0 4px 15px rgba(0,0,0,0.1)", background: "#fff", marginTop: 20 };
  const input = { padding: 10, borderRadius: 6, border: "1px solid #ccc", fontSize: 14, width: "100%" };
  const button = { padding: 12, borderRadius: 6, border: "none", background: "#2563eb", color: "white", cursor: "pointer", fontWeight: "bold", marginTop: 10 };
  const backButton = { ...button, background: "#6b7280" };
  const responseBox = { marginTop: 15, padding: 15, background: "#f3f4f6", borderRadius: 8, fontFamily: "Georgia, serif", fontSize: 14, whiteSpace: "pre-wrap", wordBreak: "break-word" };
  const allUsersBox = { marginTop: 15, padding: 15, background: "#f3f4f6", borderRadius: 8, fontFamily: "Georgia, serif", fontSize: 14, maxHeight: "7em", overflowX: "auto", overflowY: "auto", whiteSpace: "pre" };
  const errorBox = { marginTop: 15, padding: 15, background: "#fee2e2", borderRadius: 8, fontFamily: "Georgia, serif", fontSize: 14, color: "#b91c1c", whiteSpace: "pre-wrap", wordBreak: "break-word" };
  const messageBox = { marginTop: 20, padding: 15, background: "#d1fae5", borderRadius: 10, textAlign: "center", fontWeight: "bold", color: "#065f46", fontFamily: "Georgia, serif", fontSize: 15 };

  return (
    <div style={container}>
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>🚀 ITMC311 Frontend Challenge</h1>

      {/* STEP 1 */}
      {step === 1 && (
        <div style={card}>
          <h2>Create User</h2>
          <form onSubmit={handleStep1} style={{ display: "grid", gap: 10 }}>
            <input style={input} required placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input style={input} required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button style={button} disabled={step1Loading}>{step1Loading ? "Creating..." : "Create User"}</button>
          </form>
          {step1Error && <div style={errorBox}>{step1Error}</div>}
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div style={card}>
          <h2>Step 1 Response</h2>
          <div style={responseBox}>{JSON.stringify(step1Response, null, 2)}</div>
          <h2 style={{ marginTop: 20 }}>Fetch User by Code</h2>
          <form onSubmit={handleStep2} style={{ display: "grid", gap: 10 }}>
            <input style={input} required placeholder="Enter 6-char code" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} />
            <button style={button} disabled={step2Loading}>{step2Loading ? "Fetching..." : "Fetch Data"}</button>
            <button style={backButton} type="button" onClick={() => setStep(1)}>Back</button>
          </form>
          {step2Error && <div style={errorBox}>{step2Error}</div>}
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div style={card}>
          <h2>Step 2 Response</h2>
          <div style={responseBox}>{JSON.stringify(step2Response, null, 2)}</div>
          <h2 style={{ marginTop: 20 }}>Update Username</h2>
          <form onSubmit={handleStep3} style={{ display: "grid", gap: 10 }}>
            <input style={input} required placeholder="Enter ID" value={idInput} onChange={(e) => setIdInput(e.target.value)} />
            <input style={input} required placeholder="New Username" value={newUsername} onChange={(e) => setNewUsername(e.target.value)} />
            <button style={button} disabled={step3Loading}>{step3Loading ? "Updating..." : "Update Username"}</button>
            <button style={backButton} type="button" onClick={() => setStep(2)}>Back</button>
          </form>
          {step3Error && <div style={errorBox}>{step3Error}</div>}
        </div>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <div style={card}>
          <h2>Step 3 Response</h2>
          <div style={responseBox}>{JSON.stringify(step3Response, null, 2)}</div>
          <h2 style={{ marginTop: 20 }}>All Users</h2>
          <button style={button} onClick={handleStep4} disabled={step4Loading}>{step4Loading ? "Fetching..." : "Get All Users"}</button>
          <button style={backButton} type="button" onClick={() => setStep(3)}>Back</button>
          {step4Error && <div style={errorBox}>{step4Error}</div>}
          {step4Response && <div style={allUsersBox}>{JSON.stringify(step4Response, null, 2)}</div>}

          {step4Response && (
            <>
              <h2 style={{ marginTop: 20 }}>Delete User</h2>
              <form onSubmit={handleStep5} style={{ display: "grid", gap: 10 }}>
                <input style={input} required placeholder="Enter ID to delete" value={deleteId} onChange={(e) => setDeleteId(e.target.value)} />
                <button style={button} disabled={step5Loading}>{step5Loading ? "Deleting..." : "Delete User"}</button>
              </form>
              {step5Error && <div style={errorBox}>{step5Error}</div>}
            </>
          )}
        </div>
      )}

      {/* STEP 5 MESSAGE SLIDE */}
      {showStep5Message && step5Response && (
        <div style={card}>
          <div style={responseBox}>{JSON.stringify(step5Response, null, 2)}</div>
          <div style={messageBox}>🎉 Challenge Completed! ITMC{"{Well done!}"}</div>
          <button style={backButton} onClick={() => setShowStep5Message(false)}>Back to Delete</button>
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: 30, textAlign: "center", color: "#6b7280" }}> 2025 Artiaga. All Rights Reserved </div>
    </div>
  );
}
