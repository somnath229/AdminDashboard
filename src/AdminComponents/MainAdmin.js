import React, { useState } from "react";
import Sidebar from "./Sidebar";
import IngredientsListPage from "./IngredientsListPage";
import Account from "./Account";

const styles = {
  appShell: {
    display: "flex",
    minHeight: "100vh",
    fontFamily:
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    backgroundColor: "#f5f6fb",
    color: "#222",
  },
  main: {
    flex: 1,
    padding: "24px 32px",
    boxSizing: "border-box",
  },
  breadcrumb: {
    fontSize: "13px",
    color: "#7b8194",
  },
  pageTitle: {
    fontSize: "22px",
    fontWeight: 600,
  },

  wizardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  stepper: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  stepCircle: {
    width: "26px",
    height: "26px",
    borderRadius: "999px",
    border: "2px solid #c2c8da",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px",
    fontWeight: 500,
    backgroundColor: "#fff",
  },
  stepCircleActive: {
    borderColor: "#187843",
    backgroundColor: "#187843",
    color: "#fff",
  },
  stepLabel: {
    fontSize: "13px",
    marginTop: "4px",
  },
  stepContainer: { marginTop: "12px" },
  formRow: {
    display: "flex",
    gap: "16px",
    marginBottom: "12px",
  },
  formField: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    fontSize: "13px",
  },
  label: { marginBottom: "4px", fontWeight: 500 },
  required: { color: "#e53e3e", marginLeft: "2px" },
  input: {
    padding: "9px 11px",
    borderRadius: "8px",
    border: "1px solid #dde1ed",
    fontSize: "14px",
    outline: "none",
  },
  textarea: {
    padding: "9px 11px",
    borderRadius: "8px",
    border: "1px solid #dde1ed",
    fontSize: "14px",
    minHeight: "80px",
    resize: "vertical",
    outline: "none",
  },
  smallButton: {
    padding: "6px 12px",
    borderRadius: "999px",
    border: "1px dashed #c3c7d7",
    backgroundColor: "#f9fafb",
    cursor: "pointer",
    fontSize: "13px",
    marginTop: "4px",
  },
  inlineIconButton: {
    padding: "6px 10px",
    borderRadius: "999px",
    border: "1px solid #dde1ed",
    backgroundColor: "#fff",
    cursor: "pointer",
    fontSize: "12px",
    marginRight: "8px",
  },
  listItemRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "6px",
  },
  removeIcon: {
    cursor: "pointer",
    fontSize: "16px",
    color: "#c53030",
    marginLeft: "4px",
  },
  wizardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "20px",
  },
  secondaryButton: {
    backgroundColor: "#edf0f7",
    color: "#3b4256",
    border: "none",
    borderRadius: "999px",
    padding: "9px 18px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    marginRight: "8px",
  },
  summaryBlock: {
    backgroundColor: "#f7f8fd",
    borderRadius: "12px",
    padding: "12px 14px",
    marginBottom: "10px",
    fontSize: "13px",
  },
};

const STEPS = [
  "General information",
  "Benefits",
  "Properties",
  "Other",
  "Overview",
];

const initialDraft = {
  general: {
    name: "",
    scientificName: "",
    sanskritName: "",
    description: "",
    imageUrl: "",
  },
  benefits: {
    whyUse: [""],
    prakriti: {
      vata: "",
      vataReason: "",
      kapha: "",
      kaphaReason: "",
      pitta: "",
      pittaReason: "",
    },
    benefitsList: [""],
  },
  properties: {
    rasa: "",
    veerya: "",
    guna: "",
    vipaka: "",
    formulations: [""],
    therapeuticUses: [""],
  },
  other: {
    plantParts: [""],
    bestCombinedWith: "",
    locations: "",
  },
};

// ---------- WIZARD HEADER ----------

function StepHeader({ stepIndex }) {
  return (
    <div style={styles.wizardHeader}>
      <div>
        <div style={styles.breadcrumb}>Ingredient &gt; Add Ingredient</div>
        <div style={styles.pageTitle}>Add Ingredient</div>
      </div>
      <div style={styles.stepper}>
        {STEPS.map((label, index) => {
          const active = index === stepIndex;
          const completed = index < stepIndex;
          return (
            <div key={label} style={{ textAlign: "center" }}>
              <div
                style={{
                  ...styles.stepCircle,
                  ...(active || completed ? styles.stepCircleActive : {}),
                }}>
                {completed ? "✓" : index + 1}
              </div>
              <div style={styles.stepLabel}>{label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- STEP 1: GENERAL ----------

function GeneralStep({ draft, setDraft }) {
  const g = draft.general;

  const update = (field, value) => {
    setDraft({
      ...draft,
      general: { ...draft.general, [field]: value },
    });
  };

  return (
    <div style={styles.stepContainer}>
      <div style={{ marginBottom: "16px", fontWeight: 600 }}>
        General Information
      </div>
      <div style={styles.formRow}>
        <div style={styles.formField}>
          <label style={styles.label}>
            Ingredient Name<span style={styles.required}>*</span>
          </label>
          <input
            style={styles.input}
            value={g.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Eg. Chitrak"
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>Scientific Name</label>
          <input
            style={styles.input}
            value={g.scientificName}
            onChange={(e) => update("scientificName", e.target.value)}
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>Sanskrit Name</label>
          <input
            style={styles.input}
            value={g.sanskritName}
            onChange={(e) => update("sanskritName", e.target.value)}
          />
        </div>
      </div>

      <div style={styles.formRow}>
        <div style={{ ...styles.formField, flex: 2 }}>
          <label style={styles.label}>Description</label>
          <textarea
            style={styles.textarea}
            value={g.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Short overview of this ingredient…"
          />
        </div>
        <div style={{ ...styles.formField, flex: 1 }}>
          <label style={styles.label}>Image URL</label>
          <input
            style={styles.input}
            value={g.imageUrl}
            onChange={(e) => update("imageUrl", e.target.value)}
            placeholder="https://…"
          />
          {g.imageUrl && (
            <div
              style={{
                borderRadius: "12px",
                border: "1px dashed #cbd5e1",
                padding: "8px",
                marginTop: "10px",
                textAlign: "center",
              }}>
              <img
                src={g.imageUrl}
                alt="preview"
                style={{
                  maxWidth: "100%",
                  maxHeight: "140px",
                  borderRadius: "10px",
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- STEP 2: BENEFITS ----------

function BenefitsStep({ draft, setDraft }) {
  const b = draft.benefits;

  const updateField = (field, value) => {
    setDraft({
      ...draft,
      benefits: { ...draft.benefits, [field]: value },
    });
  };

  const updatePrakriti = (field, value) => {
    setDraft({
      ...draft,
      benefits: {
        ...draft.benefits,
        prakriti: { ...draft.benefits.prakriti, [field]: value },
      },
    });
  };

  const updateListItem = (field, index, value) => {
    const list = [...draft.benefits[field]];
    list[index] = value;
    updateField(field, list);
  };

  const addListItem = (field) => {
    const list = [...draft.benefits[field], ""];
    updateField(field, list);
  };

  const removeListItem = (field, index) => {
    const list = draft.benefits[field].filter((_, i) => i !== index);
    updateField(field, list.length ? list : [""]);
  };

  return (
    <div style={styles.stepContainer}>
      <div style={{ marginBottom: "12px", fontWeight: 600 }}>Why to use?</div>

      {b.whyUse.map((item, index) => (
        <div key={index} style={styles.listItemRow}>
          <input
            style={{ ...styles.input, flex: 1 }}
            placeholder="Describe one key reason…"
            value={item}
            onChange={(e) => updateListItem("whyUse", index, e.target.value)}
          />
          {b.whyUse.length > 1 && (
            <span
              style={styles.removeIcon}
              onClick={() => removeListItem("whyUse", index)}>
              ×
            </span>
          )}
        </div>
      ))}
      <button style={styles.smallButton} onClick={() => addListItem("whyUse")}>
        + Add another reason
      </button>

      <div
        style={{
          marginTop: "20px",
          fontWeight: 600,
          marginBottom: "8px",
        }}>
        Prakriti impact
      </div>

      <div style={styles.formRow}>
        <div style={styles.formField}>
          <label style={styles.label}>Vata</label>
          <input
            style={styles.input}
            value={b.prakriti.vata}
            onChange={(e) => updatePrakriti("vata", e.target.value)}
            placeholder="Balanced / Aggravate / etc."
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>Vata Reason</label>
          <input
            style={styles.input}
            value={b.prakriti.vataReason}
            onChange={(e) => updatePrakriti("vataReason", e.target.value)}
          />
        </div>
      </div>

      <div style={styles.formRow}>
        <div style={styles.formField}>
          <label style={styles.label}>Kapha</label>
          <input
            style={styles.input}
            value={b.prakriti.kapha}
            onChange={(e) => updatePrakriti("kapha", e.target.value)}
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>Kapha Reason</label>
          <input
            style={styles.input}
            value={b.prakriti.kaphaReason}
            onChange={(e) => updatePrakriti("kaphaReason", e.target.value)}
          />
        </div>
      </div>

      <div style={styles.formRow}>
        <div style={styles.formField}>
          <label style={styles.label}>Pitta</label>
          <input
            style={styles.input}
            value={b.prakriti.pitta}
            onChange={(e) => updatePrakriti("pitta", e.target.value)}
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>Pitta Reason</label>
          <input
            style={styles.input}
            value={b.prakriti.pittaReason}
            onChange={(e) => updatePrakriti("pittaReason", e.target.value)}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: "18px",
          fontWeight: 600,
          marginBottom: "8px",
        }}>
        Benefits
      </div>

      {b.benefitsList.map((item, index) => (
        <div key={index} style={styles.listItemRow}>
          <input
            style={{ ...styles.input, flex: 1 }}
            placeholder="Describe one benefit…"
            value={item}
            onChange={(e) =>
              updateListItem("benefitsList", index, e.target.value)
            }
          />
          {b.benefitsList.length > 1 && (
            <span
              style={styles.removeIcon}
              onClick={() => removeListItem("benefitsList", index)}>
              ×
            </span>
          )}
        </div>
      ))}
      <button
        style={styles.smallButton}
        onClick={() => addListItem("benefitsList")}>
        + Add another benefit
      </button>
    </div>
  );
}

// ---------- STEP 3: PROPERTIES ----------

function PropertiesStep({ draft, setDraft }) {
  const p = draft.properties;

  const updateField = (field, value) => {
    setDraft({
      ...draft,
      properties: { ...draft.properties, [field]: value },
    });
  };

  const updateListItem = (field, index, value) => {
    const list = [...draft.properties[field]];
    list[index] = value;
    updateField(field, list);
  };

  const addListItem = (field) => {
    const list = [...draft.properties[field], ""];
    updateField(field, list);
  };

  const removeListItem = (field, index) => {
    const list = draft.properties[field].filter((_, i) => i !== index);
    updateField(field, list.length ? list : [""]);
  };

  return (
    <div style={styles.stepContainer}>
      <div style={{ marginBottom: "16px", fontWeight: 600 }}>
        Ayurvedic Properties
      </div>
      <div style={styles.formRow}>
        <div style={styles.formField}>
          <label style={styles.label}>Rasa</label>
          <input
            style={styles.input}
            value={p.rasa}
            onChange={(e) => updateField("rasa", e.target.value)}
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>Veerya</label>
          <input
            style={styles.input}
            value={p.veerya}
            onChange={(e) => updateField("veerya", e.target.value)}
          />
        </div>
      </div>

      <div style={styles.formRow}>
        <div style={styles.formField}>
          <label style={styles.label}>Guna</label>
          <input
            style={styles.input}
            value={p.guna}
            onChange={(e) => updateField("guna", e.target.value)}
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>Vipaka</label>
          <input
            style={styles.input}
            value={p.vipaka}
            onChange={(e) => updateField("vipaka", e.target.value)}
          />
        </div>
      </div>

      <div style={{ marginTop: "18px", fontWeight: 600 }}>
        Important formulations
      </div>
      {p.formulations.map((item, index) => (
        <div key={index} style={styles.listItemRow}>
          <button style={styles.inlineIconButton}>Upload icon</button>
          <input
            style={{ ...styles.input, flex: 1 }}
            placeholder="Chitrak Haritaki, etc."
            value={item}
            onChange={(e) =>
              updateListItem("formulations", index, e.target.value)
            }
          />
          {p.formulations.length > 1 && (
            <span
              style={styles.removeIcon}
              onClick={() => removeListItem("formulations", index)}>
              ×
            </span>
          )}
        </div>
      ))}
      <button
        style={styles.smallButton}
        onClick={() => addListItem("formulations")}>
        + Add another formulation
      </button>

      <div style={{ marginTop: "18px", fontWeight: 600 }}>Therapeutic uses</div>
      {p.therapeuticUses.map((item, index) => (
        <div key={index} style={styles.listItemRow}>
          <input
            style={{ ...styles.input, flex: 1 }}
            placeholder="Describe one therapeutic use…"
            value={item}
            onChange={(e) =>
              updateListItem("therapeuticUses", index, e.target.value)
            }
          />
          {p.therapeuticUses.length > 1 && (
            <span
              style={styles.removeIcon}
              onClick={() => removeListItem("therapeuticUses", index)}>
              ×
            </span>
          )}
        </div>
      ))}
      <button
        style={styles.smallButton}
        onClick={() => addListItem("therapeuticUses")}>
        + Add another item
      </button>
    </div>
  );
}

// ---------- STEP 4: OTHER ----------

function OtherStep({ draft, setDraft }) {
  const o = draft.other;

  const updateField = (field, value) => {
    setDraft({
      ...draft,
      other: { ...draft.other, [field]: value },
    });
  };

  const updatePart = (index, value) => {
    const parts = [...o.plantParts];
    parts[index] = value;
    updateField("plantParts", parts);
  };

  const addPart = () => {
    updateField("plantParts", [...o.plantParts, ""]);
  };

  const removePart = (index) => {
    const parts = o.plantParts.filter((_, i) => i !== index);
    updateField("plantParts", parts.length ? parts : [""]);
  };

  return (
    <div style={styles.stepContainer}>
      <div style={{ marginBottom: "16px", fontWeight: 600 }}>
        Plant parts and purpose
      </div>
      {o.plantParts.map((item, index) => (
        <div key={index} style={styles.listItemRow}>
          <input
            style={{ ...styles.input, flex: 1 }}
            placeholder="Root – digestion, skin conditions…"
            value={item}
            onChange={(e) => updatePart(index, e.target.value)}
          />
          {o.plantParts.length > 1 && (
            <span style={styles.removeIcon} onClick={() => removePart(index)}>
              ×
            </span>
          )}
        </div>
      ))}
      <button style={styles.smallButton} onClick={addPart}>
        + Add another plant part
      </button>

      <div style={{ marginTop: "18px", fontWeight: 600 }}>
        Best combined with
      </div>
      <textarea
        style={styles.textarea}
        value={o.bestCombinedWith}
        onChange={(e) => updateField("bestCombinedWith", e.target.value)}
        placeholder="Pippali, Maricha, etc."
      />

      <div style={{ marginTop: "18px", fontWeight: 600 }}>
        Geographical locations
      </div>
      <textarea
        style={styles.textarea}
        value={o.locations}
        onChange={(e) => updateField("locations", e.target.value)}
        placeholder="Native to tropical and subtropical regions…"
      />
    </div>
  );
}

// ---------- STEP 5: OVERVIEW ----------

function OverviewStep({ draft }) {
  const { general, benefits, properties, other } = draft;

  return (
    <div style={styles.stepContainer}>
      <div style={{ marginBottom: "16px", fontWeight: 600 }}>Overview</div>
      <div style={styles.summaryBlock}>
        <strong>{general.name || "Untitled ingredient"}</strong>
        {general.scientificName && (
          <span
            style={{ marginLeft: "8px", fontSize: "12px", color: "#6b7280" }}>
            ({general.scientificName})
          </span>
        )}
        <div style={{ marginTop: "6px" }}>
          {general.description || "No description yet."}
        </div>
      </div>

      <div style={styles.summaryBlock}>
        <strong>Benefits</strong>
        <ul
          style={{
            paddingLeft: "20px",
            margin: "6px 0 0",
            fontSize: "13px",
          }}>
          {benefits.whyUse
            .filter((item) => item.trim())
            .map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          {benefits.benefitsList
            .filter((item) => item.trim())
            .map((item, idx) => (
              <li key={`b-${idx}`}>{item}</li>
            ))}
        </ul>
      </div>

      <div style={styles.summaryBlock}>
        <strong>Ayurvedic properties</strong>
        <div style={{ marginTop: "4px" }}>
          Rasa: {properties.rasa || "—"} • Veerya: {properties.veerya || "—"} •
          Guna: {properties.guna || "—"} • Vipaka: {properties.vipaka || "—"}
        </div>
      </div>

      <div style={styles.summaryBlock}>
        <strong>Other details</strong>
        <div style={{ marginTop: "4px" }}>
          <div>
            <strong>Plant parts:</strong>{" "}
            {other.plantParts.filter((p) => p.trim()).join(", ") || "—"}
          </div>
          <div>
            <strong>Best combined with:</strong> {other.bestCombinedWith || "—"}
          </div>
          <div>
            <strong>Locations:</strong> {other.locations || "—"}
          </div>
        </div>
      </div>

      <div style={{ marginTop: "8px", fontSize: "12px", color: "#6b7280" }}>
        Review everything above and click <strong>Save</strong> to add this
        ingredient to the list.
      </div>
    </div>
  );
}

// ---------- WIZARD WRAPPER ----------

function AddIngredientWizard({ draft, setDraft, onCancel, onSave }) {
  const [stepIndex, setStepIndex] = useState(0);

  const next = () => setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
  const back = () => setStepIndex((i) => Math.max(i - 1, 0));

  const handleSave = () => {
    onSave(draft);
    setStepIndex(0);
  };

  let stepContent = null;
  if (stepIndex === 0)
    stepContent = <GeneralStep draft={draft} setDraft={setDraft} />;
  if (stepIndex === 1)
    stepContent = <BenefitsStep draft={draft} setDraft={setDraft} />;
  if (stepIndex === 2)
    stepContent = <PropertiesStep draft={draft} setDraft={setDraft} />;
  if (stepIndex === 3)
    stepContent = <OtherStep draft={draft} setDraft={setDraft} />;
  if (stepIndex === 4) stepContent = <OverviewStep draft={draft} />;

  return (
    <div>
      <StepHeader stepIndex={stepIndex} />
      <div style={styles.card}>
        {stepContent}
        <div style={styles.wizardFooter}>
          <div>
            <button style={styles.secondaryButton} onClick={onCancel}>
              Cancel
            </button>
          </div>
          <div>
            {stepIndex > 0 && (
              <button style={styles.secondaryButton} onClick={back}>
                Back
              </button>
            )}
            {stepIndex < STEPS.length - 1 && (
              <button style={styles.primaryButton} onClick={next}>
                Next
              </button>
            )}
            {stepIndex === STEPS.length - 1 && (
              <button style={styles.primaryButton} onClick={handleSave}>
                Save ingredient
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- ROOT APP ----------

let nextId = 1;
export default function MainAdmin() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [ingredients, setIngredients] = useState([]);
  const [draft, setDraft] = useState(initialDraft);

  const handleSaveIngredient = (data) => {
    const withId = { ...data, id: nextId++ };
    setIngredients((prev) => [...prev, withId]);
    setDraft(initialDraft);
    setCurrentPage("ingredients-list");
  };

  const handleSelectIngredient = (ing) => {
    setDraft(ing); // open existing ingredient in wizard
    setCurrentPage("ingredients-add");
  };

  const renderPage = () => {
    if (currentPage === "dashboard") {
      return <Account />;
    }
    if (currentPage === "ingredients-list") {
      return (
        <IngredientsListPage
          ingredients={ingredients}
          onAddClick={() => {
            setDraft(initialDraft);
            setCurrentPage("ingredients-add");
          }}
          onSelectIngredient={handleSelectIngredient}
        />
      );
    }

    if (currentPage === "ingredients-add") {
      return (
        <AddIngredientWizard
          draft={draft}
          setDraft={setDraft}
          onCancel={() => setCurrentPage("ingredients-list")}
          onSave={handleSaveIngredient}
        />
      );
    }

    // other menu items placeholder
    return (
      <div>
        <div style={styles.topBar}>
          <div>
            <div style={styles.breadcrumb}>Dashboard</div>
            <div style={styles.pageTitle}>{currentPage}</div>
          </div>
        </div>
        <div style={styles.card}>
          {/* <Account/> */}
          This screen is not implemented.
        </div>
      </div>
    );
  }; 

  return (
    <div style={styles.appShell}>
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main style={styles.main}>{renderPage()}</main>
    </div>
  );
}
