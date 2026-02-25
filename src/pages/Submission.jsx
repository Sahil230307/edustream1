import React, { useEffect, useState } from "react";

const STORAGE_KEY = "edustream_submissions";

export default function Submission() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSubmissions(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to load submissions:", e);
    }
  }, []);

  const persist = (items) => {
    setSubmissions(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save submissions:", e);
    }
  };

  const readFileAsDataURL = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("File read error"));
      reader.onload = () =>
        resolve({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
          name: file.name,
          size: file.size,
          type: file.type,
          dataURL: reader.result,
          uploadedAt: Date.now(),
        });
      reader.readAsDataURL(file);
    });

  const handleFileChange = async (e) => {
    const selected = Array.from(e.target.files || []);
    if (!selected.length) return;
    setLoading(true);
    try {
      const items = await Promise.all(selected.map(readFileAsDataURL));
      const updated = [...items, ...submissions];
      persist(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      e.target.value = null;
    }
  };

  const removeItem = (id) => {
    const updated = submissions.filter((s) => s.id !== id);
    persist(updated);
  };

  const clearAll = () => {
    persist([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Submission</h2>

      <div style={{ marginBottom: 12 }}>
        <input type="file" multiple onChange={handleFileChange} />
        <button onClick={clearAll} style={{ marginLeft: 8 }}>
          Clear All
        </button>
      </div>

      {loading && <div>Reading files…</div>}

      <div>
        {submissions.length === 0 ? (
          <div>No submissions yet.</div>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {submissions.map((s) => (
              <li
                key={s.id}
                style={{
                  marginBottom: 12,
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 6,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: "#666" }}>
                      {(s.size / 1024).toFixed(1)} KB • {s.type || "(unknown)"}
                      {' • '}
                      {new Date(s.uploadedAt).toLocaleString()}
                    </div>
                    {s.type?.startsWith("image/") && (
                      <img
                        src={s.dataURL}
                        alt={s.name}
                        style={{ marginTop: 8, maxWidth: 240, maxHeight: 160, display: "block" }}
                      />
                    )}
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <a href={s.dataURL} download={s.name} style={{ textDecoration: "none" }}>
                      <button>Download</button>
                    </a>
                    <button onClick={() => removeItem(s.id)}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
