import { useState, useEffect } from "react";
import Modal from "./Modal";
import { useApp } from "../context/AppContext";

/**
 * Reusable modal form for adding and editing books.
 *
 * Props:
 *  - isOpen      {boolean}        – controls whether the modal is visible
 *  - onClose     {function}       – called when the modal should close
 *  - onSubmit    {function}       – called with the completed form data on save
 *  - initialData {object | null}  – null = Add mode, existing book object = Edit mode
 *
 * Fields marked with * are required (title, author).
 * All other fields — including publisher and publishingDate — are optional.
 */

// ─── Default empty state for "Add New Book" mode ─────────────────────────────
// Every key here matches a field in the form. Starting with empty strings
// means React always treats these as controlled inputs (no uncontrolled→controlled warning).
const emptyForm = {
  title: "",
  author: "",
  isbn: "",
  price: "",
  language: "",
  pagecount: "",
  genre: "",
  publisher: "",        // optional – shown on the detail page under "Publisher"
  publishingDate: "",   // optional – shown on the detail page under "Publish Date"
  description: "",
};

export default function BookFormModal({ isOpen, onClose, onSubmit, initialData }) {
  // language comes from AppContext (UI language: "de" or "en").
  // books was removed from AppContext; we don't need it here.
  const { language } = useApp();

  // isEditMode is true when initialData is a book object, false when it's null (Add mode).
  const isEditMode = initialData !== null && initialData !== undefined;

  // form holds the current value of every input field.
  const [form, setForm] = useState(emptyForm);

  // ─── Pre-fill / reset the form whenever the modal opens or the book changes ──
  // This useEffect runs when:
  //   • isOpen changes (modal opens or closes)
  //   • initialData changes (a different book is passed in for editing)
  //
  // In Edit mode  → copy every field from the existing book into the form state.
  //                 The ?? "" fallback ensures we never get undefined in a controlled input.
  // In Add mode   → reset everything back to empty strings.
  useEffect(() => {
    if (isEditMode) {
      setForm({
        title:         initialData.title         ?? "",
        author:        initialData.author        ?? "",
        isbn:          initialData.isbn          ?? "",
        price:         initialData.price         ?? "",
        language:      initialData.language      ?? "",
        pagecount:     initialData.pagecount     ?? "",
        genre:         initialData.genre         ?? "",
        publisher:     initialData.publisher     ?? "",   // pre-fill if the book has one
        publishingDate: initialData.publishingDate ?? "", // pre-fill if the book has one
        description:   initialData.description   ?? "",
      });
    } else {
      // Add mode: clear everything so the form is blank for a new entry.
      setForm(emptyForm);
    }
  }, [initialData, isOpen]); // re-run whenever the book or open-state changes

  // ─── Generic change handler ───────────────────────────────────────────────
  // e.target.name must match a key in the form object (set via the `name` prop on each input).
  // The spread keeps all other fields intact and only overwrites the changed one.
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ─── Submit handler ───────────────────────────────────────────────────────
  const handleSubmit = () => {
    // Guard: title and author are the only required fields.
    if (!form.title || !form.author) return;

    // Build the payload that will be passed to onSubmit (which calls dispatch).
    const payload = {
      // In Edit mode, spread initialData first so we keep fields like:
      //   id, averageRating, ratingCount
      // that are not part of this form but must not be lost on update.
      ...(isEditMode ? { ...initialData } : {}),

      // Then overwrite with the current form values.
      title:          form.title,
      author:         form.author,
      isbn:           form.isbn,
      price:          parseFloat(form.price)   || 0,   // convert string → number
      language:       form.language,
      pagecount:      parseInt(form.pagecount) || 0,   // convert string → number
      genre:          form.genre,
      publisher:      form.publisher,       // may be empty string — that's fine
      publishingDate: form.publishingDate,  // may be empty string — that's fine
      description:    form.description,
    };

    // Hand the payload off to the parent (ExploreBooksView or BookDetailsView),
    // which dispatches addBook or updateBook to Redux.
    onSubmit(payload);
    onClose(); // close the modal after saving
  };

  // ─── Field definitions ────────────────────────────────────────────────────
  // Each object maps to one <input> rendered in the form.
  // Fields without `required: true` are optional — the submit button stays
  // enabled even if they are empty.
  //
  // `type` defaults to "text" when omitted.
  const fields = [
    {
      name: "title",
      label: language === "de" ? "Titel *"        : "Title *",       // required
    },
    {
      name: "author",
      label: language === "de" ? "Autor *"        : "Author *",      // required
    },
    {
      name: "genre",
      label: language === "de" ? "Genre"          : "Genre",
    },
    {
      name: "isbn",
      label: "ISBN",
    },
    {
      name: "price",
      label: language === "de" ? "Preis"          : "Price",
      type: "number",
    },
    {
      name: "language",
      label: language === "de" ? "Sprache"        : "Language",
    },
    {
      name: "pagecount",
      label: language === "de" ? "Seitenanzahl"  : "Page Count",
      type: "number",
    },
    {
      name: "publisher",
      // Clearly labelled as optional so the user knows it can be left blank.
      label: language === "de" ? "Verlag (optional)"         : "Publisher (optional)",
    },
    {
      name: "publishingDate",
      // Free-text so the user can enter any format (e.g. "2023", "March 2023").
      label: language === "de" ? "Erscheinungsdatum (optional)" : "Publish Date (optional)",
    },
  ];

  // ─── Dynamic modal title and submit button label ──────────────────────────
  const modalTitle = isEditMode
    ? (language === "de" ? "Buch bearbeiten"        : "Edit Book")
    : (language === "de" ? "Neues Buch hinzufügen"  : "Add New Book");

  const submitLabel = isEditMode
    ? (language === "de" ? "Speichern"   : "Save Changes")
    : (language === "de" ? "Hinzufügen"  : "Add Book");

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={modalTitle} maxWidth="max-w-lg">
      <div className="flex flex-col gap-3">

        {/* Render one <input> per field definition */}
        {fields.map(({ name, label, type }) => (
          <input
            key={name}
            name={name}              // must match the key in the `form` state object
            type={type ?? "text"}    // "number" for price/pagecount, "text" for everything else
            value={form[name]}       // controlled: always reflects current form state
            onChange={handleChange}  // updates only this field in form state
            placeholder={label}      // shown as grey hint text when the field is empty
            className="bg-bg-input border-2 border-border-color rounded-sm px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-primary transition-all"
          />
        ))}

        {/* Description is a textarea (multi-line) so it gets its own element */}
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder={language === "de" ? "Beschreibung (optional)" : "Description (optional)"}
          rows={3}
          className="bg-bg-input border-2 border-border-color rounded-sm px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-primary transition-all resize-none"
        />

        {/* Submit button — disabled only when the two required fields are empty */}
        <button
          onClick={handleSubmit}
          disabled={!form.title || !form.author}  // only title + author are required
          className="bg-accent-primary text-white border-2 border-border-color rounded-sm px-4 py-2 font-bold mt-2 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {submitLabel}
        </button>
      </div>
    </Modal>
  );
}
