import React from "react";

const styles = {
  sidebar: {
    width: "240px",
    backgroundColor: "#ffffff",
    borderRight: "1px solid #e3e4ea",
    padding: "24px 16px",
    boxSizing: "border-box",
  },
  logo: {
    fontSize: "22px",
    fontWeight: 700,
    marginBottom: "32px",
    letterSpacing: "0.12em",
  },
  menuGroupTitle: {
    fontSize: "11px",
    textTransform: "uppercase",
    color: "#9aa0b5",
    margin: "16px 0 4px",
  },
  menuItem: {
    display: "flex",
    alignItems: "center",
    padding: "8px 10px",
    borderRadius: "8px",
    fontSize: "14px",
    cursor: "pointer",
    marginBottom: "4px",
  },
  menuItemActive: {
    backgroundColor: "#e7f4ec",
    color: "#187843",
    fontWeight: 600,
  },
};

export default function Sidebar({ currentPage, setCurrentPage }) {
  const renderItem = (key, label) => {
    const active = currentPage === key;
    return (
      <div
        key={key}
        style={{
          ...styles.menuItem,
          ...(active ? styles.menuItemActive : {}),
        }}
        onClick={() => setCurrentPage(key)}>
        <span style={{ marginLeft: "6px" }}>{label}</span>
      </div>
    );
  };

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>AMRUTAM</div>
      <div style={styles.menuGroupTitle}>Main</div>
      {renderItem("dashboard", "Dashboard")}
      {renderItem("doctors", "Doctors")}
      {/* {renderItem("patients", "Patients")} */}
      {renderItem("appointments", "Appointments")}

      <div style={styles.menuGroupTitle}>Catalog</div>
      {renderItem("ingredients-list", "Ingredients List")}
      {renderItem("ingredients-add", "Add Ingredient")}
    </aside>
  );
}
