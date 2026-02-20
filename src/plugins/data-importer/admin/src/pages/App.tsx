import React, { useState } from "react";

const App = () => {
  const [file, setFile] = useState<File | null>(null);
  const [rows, setRows] = useState<any[]>([]);
  const [uid, setUid] = useState("api::fund-data.fund-data");

  const preview = async () => {
    if (!file) return alert("Select file");
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/data-importer/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setRows(data.preview || []);
  };

  const importData = async () => {
    const res = await fetch("/data-importer/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rows, uid }),
    });

    const data = await res.json();
    alert(`Imported ${data.imported} rows`);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Data Importer</h1>

      <label>Target Collection:</label>
      <select value={uid} onChange={(e) => setUid(e.target.value)}>
        <option value="api::fund-data.fund-data">Fund Data</option>
        <option value="api::user.user">User</option>
      </select>

      <br /><br />

      <input
        type="file"
        accept=".csv,.xlsx"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <button onClick={preview}>Preview</button>

      {rows.length > 0 && (
        <>
          <h3>Preview (first 10 rows)</h3>

          <table border={1}>
            <thead>
              <tr>
                {Object.keys(rows[0]).map((k) => (
                  <th key={k}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 10).map((r, i) => (
                <tr key={i}>
                  {Object.values(r).map((v, j) => (
                    <td key={j}>{String(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <button onClick={importData}>Import Data</button>
        </>
      )}
    </div>
  );
};

export default App;
