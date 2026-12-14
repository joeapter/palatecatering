"use client";

import { useState } from "react";
import { MAX_BODY, MAX_HEADING, MAX_TOPICS, validateTopics, type Topic } from "@/lib/storefront/pesach-info";

export function PesachEditor({ initial, schedule }: { initial: Topic[]; schedule: Topic[] }) {
  const [topics, setTopics] = useState(initial);
  const [published, setPublished] = useState(initial);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(topics) !== JSON.stringify(published);
  const field = "mt-2 block w-full rounded-lg border border-ink/20 px-3 py-2 text-base font-normal";

  function update(next: Topic[]) {
    setStatus("");
    setTopics(next);
  }

  function move(from: number, to: number) {
    const next = [...topics];
    next.splice(to, 0, ...next.splice(from, 1));
    update(next);
  }

  async function publish() {
    const error = validateTopics(topics);
    if (error) return setStatus(error);
    setSaving(true);
    setStatus("Publishing…");
    try {
      const response = await fetch("/api/admin/design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "savePesach", topics }),
      });
      if (!response.ok) throw new Error((await response.json()).error || "Could not publish.");
      setPublished(topics);
      setStatus("Published. Allow up to five minutes for the PDF to refresh.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Could not publish.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="max-w-3xl space-y-5">
      <h2 className="display text-4xl font-semibold">Pesach information</h2>
      <div className="rounded-2xl border border-ink/10 bg-white p-5">
        <p className="text-xs font-bold tracking-widest text-clay uppercase">From order windows</p>
        {schedule.map(({ heading, body }) => (
          <div className="mt-4 text-sm leading-6" key={heading}><b>{heading}</b><p>{body}</p></div>
        ))}
        <a className="mt-4 inline-block text-sm underline" href="/admin/windows">Edit schedule</a>
      </div>
      <p className="text-sm leading-6">Add topics below the schedule. Line breaks are preserved on the ordering page, in the booklet and in the PDF.</p>
      <fieldset disabled={saving} className="space-y-4">
        {topics.map((topic, index) => (
          <div key={index} className="space-y-4 rounded-2xl border border-ink/10 bg-white p-5 text-sm font-semibold">
            <div className="flex flex-wrap items-center gap-4">
              <span className="mr-auto">Topic {index + 1}</span>
              <button disabled={!index} className="disabled:opacity-30" onClick={() => move(index, index - 1)}>↑ Up</button>
              <button disabled={index === topics.length - 1} className="disabled:opacity-30" onClick={() => move(index, index + 1)}>↓ Down</button>
              <button className="text-pomegranate" onClick={() => update(topics.filter((_, i) => i !== index))}>Remove</button>
            </div>
            <label className="block">Heading
              <input dir="auto" className={field} maxLength={MAX_HEADING} value={topic.heading}
                onChange={(e) => update(topics.map((t, i) => i === index ? { ...t, heading: e.target.value } : t))} />
            </label>
            <label className="block">Text
              <textarea dir="auto" className={field} rows={5} maxLength={MAX_BODY} value={topic.body}
                onChange={(e) => update(topics.map((t, i) => i === index ? { ...t, body: e.target.value } : t))} />
              <span className="mt-1 block text-right text-xs font-normal">{topic.body.length} / {MAX_BODY}</span>
            </label>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
          <button className="rounded-full border border-ink px-5 py-3 disabled:opacity-40" disabled={topics.length >= MAX_TOPICS}
            onClick={() => update([...topics, { heading: "", body: "" }])}>+ Add topic</button>
          <button className="rounded-full bg-ink px-5 py-3 text-white disabled:opacity-40" disabled={!dirty} onClick={publish}>Publish changes</button>
          {dirty && <button className="underline" onClick={() => update(published)}>Discard changes</button>}
        </div>
      </fieldset>
      <p role="status" className="text-sm font-bold">{status}</p>
      <div className="flex gap-5 text-sm underline">
        <a href="/holidays/pesach" target="_blank" rel="noopener">Ordering page</a>
        <a href="/holidays/pesach/menu" target="_blank" rel="noopener">Booklet</a>
        <a href="/menus/palate-pesach-menu-2027.pdf" target="_blank" rel="noopener">PDF</a>
      </div>
    </section>
  );
}
