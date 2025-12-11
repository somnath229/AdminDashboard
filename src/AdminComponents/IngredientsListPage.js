import React, { useState } from "react";
const styles = {
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  breadcrumb: {
    fontSize: "13px",
    color: "#7b8194",
  },
  pageTitle: {
    fontSize: "22px",
    fontWeight: 600,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "20px 24px",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
    boxSizing: "border-box",
  },
  searchRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  searchInput: {
    flex: 1,
    borderRadius: "999px",
    border: "1px solid #e0e3ef",
    padding: "10px 14px",
    fontSize: "14px",
    outline: "none",
    marginRight: "12px",
  },
  primaryButton: {
    backgroundColor: "#187843",
    color: "#fff",
    border: "none",
    borderRadius: "999px",
    padding: "9px 18px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
  },
  th: {
    textAlign: "left",
    padding: "10px 4px",
    borderBottom: "1px solid #edf0f7",
    color: "#9aa0b5",
    fontWeight: 500,
  },
  td: {
    padding: "10px 4px",
    borderBottom: "1px solid #f1f2f7",
  },
  statusActive: {
    color: "#1a874e",
    fontWeight: 600,
  },
};

export default function IngredientsListPage({
  ingredients,
  onAddClick,
  onSelectIngredient,
}) {
  const [search, setSearch] = useState("");

  const filtered = ingredients.filter((ing) =>
    ing.general.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={styles.topBar}>
        <div>
          <div style={styles.breadcrumb}>Ingredients &gt; Ingredients List</div>
          <div style={styles.pageTitle}>Ingredients</div>
        </div>
        <span style={{ fontSize: "13px", color: "#7b8194" }}>
          Admin • John Doe
        </span>
      </div>

      <div style={styles.card}>
        <div style={styles.searchRow}>
          <input
            placeholder="Search ingredients"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
          <button style={styles.primaryButton} onClick={onAddClick}>
            + Add Ingredient
          </button>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Ingredient</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan="3"
                  style={{
                    ...styles.td,
                    textAlign: "center",
                    padding: "18px 0",
                  }}>
                  No ingredients yet. Click “Add Ingredient” to create one.
                </td>
              </tr>
            )}
            {filtered.map((ing) => (
              <tr
                key={ing.id}
                style={{ cursor: "pointer" }}
                onClick={() => onSelectIngredient(ing)}>
                <td style={styles.td}>
                  {ing.general.name || "Untitled ingredient"}
                </td>
                <td style={styles.td}>
                  {ing.general.description
                    ? ing.general.description.slice(0, 80) + "…"
                    : "—"}
                </td>
                <td style={{ ...styles.td, ...styles.statusActive }}>Active</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
