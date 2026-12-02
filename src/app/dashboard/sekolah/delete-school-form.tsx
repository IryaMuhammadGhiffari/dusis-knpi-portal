"use client";

import { deleteSchoolAction } from "@/actions/schools";

export function DeleteSchoolForm({
  id,
  name,
  csrf,
}: {
  id: number;
  name: string;
  csrf: string;
}) {
  return (
    <form
      action={deleteSchoolAction}
      onSubmit={(event) => {
        if (!window.confirm(`Hapus data ${name}? Tindakan ini tidak dapat dibatalkan.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="_csrf" value={csrf} />
      <button type="submit" className="btn-danger btn-sm">
        Hapus sekolah
      </button>
    </form>
  );
}
