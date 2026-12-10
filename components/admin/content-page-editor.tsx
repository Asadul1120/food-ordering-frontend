"use client";

import type { FormEvent } from "react";

import Link from "next/link";
import { FetchError } from "ofetch";

import { toast } from "sonner";

import {
  useAdminContentPage,
  useUpdateContentPage,
} from "@/hooks/content-page.hook";

import { getErrorMessage } from "@/lib/utils";

import type { UpdateContentPagePayload } from "@/types/content-page.type";

interface Props {
  slug: string;
  pageName: string;
}

const inputClass =
  "w-full rounded-lg border border-[#dce5de] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#08613f] focus:ring-2 focus:ring-[#08613f]/10";

export default function ContentPageEditor({ slug, pageName }: Props) {
  const query = useAdminContentPage(slug);

  const save = useUpdateContentPage(slug);

  const isCreating =
    query.error instanceof FetchError && query.error.status === 404;
  const page =
    query.data?.data ??
    (isCreating
      ? {
          slug,
          eyebrow: "Website page",
          title: pageName,
          description: "",
          sections: [{ heading: "Overview", body: "", bullets: [] }],
          isPublished: false,
          updatedAt: "",
        }
      : undefined);

  // Submit form.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!page) return;

    const form = event.currentTarget;

    const formData = new FormData(form);

    // Collect all sections.
    const sections = page.sections.map((section, index) => {
      const heading = String(formData.get(`heading-${index}`) ?? "");

      const body = String(formData.get(`body-${index}`) ?? "");

      const bulletsText = String(formData.get(`bullets-${index}`) ?? "");

      const bullets = bulletsText
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

      return {
        heading,
        body,
        bullets,
      };
    });

    // Prepare update data.
    const payload: UpdateContentPagePayload = {
      eyebrow: String(formData.get("eyebrow") ?? ""),

      title: String(formData.get("title") ?? ""),

      description: String(formData.get("description") ?? ""),

      sections,

      isPublished: formData.has("isPublished"),
    };

    try {
      const response = await save.mutateAsync(payload);

      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  // Loading.
  if (query.isPending) {
    return <p className="text-sm text-[#73817b]">Loading page content...</p>;
  }

  // Error.
  if ((query.isError && !isCreating) || !page) {
    return (
      <div className="rounded-xl bg-white p-6">
        <p className="text-sm text-red-600">
          {query.error
            ? getErrorMessage(query.error)
            : "Content page not found"}
        </p>

        <button
          type="button"
          onClick={() => void query.refetch()}
          className="mt-4 text-sm font-semibold text-[#08613f] underline"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[2px] text-[#08613f]">
            Restaurant Settings / Website Pages
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#052b24]">
            {pageName}
          </h1>

          <p className="mt-2 text-sm text-[#73817b]">
            {isCreating
              ? "This page has not been created yet. Save it as a draft to create it."
              : "Update the content displayed on your website."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/dashboard/admin/restaurant-settings"
            className="inline-flex h-10 items-center justify-center rounded-full border border-[#dce5de] bg-white px-4 text-sm font-semibold text-[#052b24] hover:bg-[#edf7f1]"
          >
            Back to Settings
          </Link>

          {!isCreating && (
            <Link
              href={`/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#08613f] px-4 text-sm font-semibold text-white hover:bg-[#064d34]"
            >
              Preview Page
            </Link>
          )}
        </div>
      </div>

      {/* Editor Form */}
      <form
        key={page.updatedAt}
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#e7ece7] bg-white p-5 shadow-sm sm:p-7"
      >
        <fieldset disabled={save.isPending} className="space-y-7">
          {/* Basic Information */}
          <div>
            <h2 className="text-lg font-bold text-[#052b24]">
              Page Information
            </h2>

            <p className="mt-1 text-xs text-[#73817b]">
              Update the main heading and introduction.
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                Eyebrow Text
                <input
                  name="eyebrow"
                  defaultValue={page.eyebrow}
                  maxLength={80}
                  required
                  className={inputClass}
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold">
                Page Title
                <input
                  name="title"
                  defaultValue={page.title}
                  maxLength={120}
                  required
                  className={inputClass}
                />
              </label>
            </div>

            <label className="mt-5 grid gap-2 text-sm font-semibold">
              Page Description
              <textarea
                name="description"
                defaultValue={page.description}
                maxLength={500}
                rows={3}
                className={inputClass}
              />
            </label>
          </div>

          <div className="border-t border-[#e7ece7]" />

          {/* Page Sections */}
          <div>
            <h2 className="text-lg font-bold text-[#052b24]">Page Sections</h2>

            <p className="mt-1 text-xs text-[#73817b]">
              Edit each section without changing the website design.
            </p>

            <div className="mt-5 space-y-5">
              {page.sections.map((section, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-[#e7ece7] bg-[#fafcf9] p-4 sm:p-5"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-bold text-[#08613f]">
                      Section {index + 1}
                    </h3>
                  </div>

                  <label className="grid gap-2 text-sm font-semibold">
                    Section Heading
                    <input
                      name={`heading-${index}`}
                      defaultValue={section.heading}
                      maxLength={120}
                      required
                      className={inputClass}
                    />
                  </label>

                  <label className="mt-4 grid gap-2 text-sm font-semibold">
                    Section Description
                    <textarea
                      name={`body-${index}`}
                      defaultValue={section.body}
                      maxLength={5000}
                      rows={5}
                      className={inputClass}
                    />
                    <span className="text-xs font-normal text-[#73817b]">
                      Use a blank line to separate paragraphs.
                    </span>
                  </label>

                  <label className="mt-4 grid gap-2 text-sm font-semibold">
                    Bullet Points
                    <textarea
                      name={`bullets-${index}`}
                      defaultValue={section.bullets.join("\n")}
                      rows={4}
                      className={inputClass}
                    />
                    <span className="text-xs font-normal text-[#73817b]">
                      Write one bullet point per line.
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#e7ece7]" />

          {/* Publish Status */}
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              name="isPublished"
              defaultChecked={page.isPublished}
              className="h-4 w-4 accent-[#08613f]"
            />

            <span>
              <span className="block text-sm font-semibold text-[#052b24]">
                Publish this page
              </span>

              <span className="mt-1 block text-xs text-[#73817b]">
                Unpublished pages will not be visible on the public website.
              </span>
            </span>
          </label>

          {/* Save Button */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={save.isPending}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#08613f] px-7 text-sm font-bold text-white transition hover:bg-[#064d34] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {save.isPending
                ? isCreating
                  ? "Creating Page..."
                  : "Saving Changes..."
                : isCreating
                  ? "Create Page"
                  : "Save Changes"}
            </button>

            <span className="text-xs text-[#73817b]">
              Changes will be saved to the database.
            </span>
          </div>
        </fieldset>
      </form>
    </div>
  );
}
