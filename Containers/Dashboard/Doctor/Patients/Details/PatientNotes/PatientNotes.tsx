
"use client";

import { useState } from "react";
import { FiFileText, FiPlus } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./PatientNotes.css";

interface PatientNotesProps {
  notes: string[];
  onNotesChange: (notes: string[]) => void;
}

export default function PatientNotes({
  notes,
  onNotesChange,
}: PatientNotesProps) {
  const [newNote, setNewNote] = useState("");

  const handleAddNote = () => {
    const value = newNote.trim();

    if (!value) return;

    onNotesChange([value, ...notes]);
    setNewNote("");
  };

  return (
    <section className="patient-notes">
      <div className="patient-notes-header">
        <h2>یادداشت‌های پزشک</h2>
        <FiFileText />
      </div>

      <div className="patient-notes-form">
        <textarea
          value={newNote}
          onChange={(event) => setNewNote(event.target.value)}
          placeholder="یادداشت جدید خود را درباره این بیمار بنویسید..."
          rows={3}
        />

        <Button
          theme="primary"
          type="button"
          onClick={handleAddNote}
        >
          <FiPlus />
          افزودن یادداشت
        </Button>
      </div>

      <div className="patient-notes-list">
        {notes.length === 0 ? (
          <p className="patient-notes-empty">
            هنوز یادداشتی برای این بیمار ثبت نشده است.
          </p>
        ) : (
          notes.map((note, index) => (
            <article className="patient-note-item" key={index}>
              <FiFileText />
              <p>{note}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
