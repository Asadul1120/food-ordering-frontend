// "use client";

// import type { FormEvent } from "react";
// import Image from "next/image";
// import { toast } from "sonner";
// import {
//   useRestaurantSetting,
//   useSaveRestaurantSetting,
// } from "@/hooks/restaurant-setting.hook";
// import { weekdays } from "@/lib/restaurant-hours";
// import { getErrorMessage } from "@/lib/utils";

// const fields = [
//   { name: "name", label: "Restaurant name", max: 100 },
//   { name: "tagline", label: "Tagline", max: 120 },

//   { name: "phone", label: "Phone (+880…)", max: 16, type: "tel" },
//   {
//     name: "whatsappNumber",
//     label: "WhatsApp (+880…)",
//     max: 16,
//     type: "tel",
//   },

//   // New email fields
//   {
//     name: "supportEmail",
//     label: "Support email",
//     max: 254,
//     type: "email",
//   },
//   {
//     name: "email",
//     label: "General email",
//     max: 254,
//     type: "email",
//   },

//   { name: "address", label: "Address", max: 300 },
//   { name: "deliveryArea", label: "Delivery area", max: 250 },
//   { name: "googleMapsUrl", label: "Google Maps link", max: 500, type: "url" },
//   { name: "facebookUrl", label: "Facebook link", max: 500, type: "url" },
// ] as const;

// const inputClass =
//   "w-full rounded-lg border border-gray-200 bg-white px-3 py-2";

// export default function RestaurantSettingsForm() {
//   const query = useRestaurantSetting();
//   const save = useSaveRestaurantSetting();
//   const setting = query.data?.data;

//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     const form = event.currentTarget;
//     const body = new FormData(form);

//     const hours = weekdays.map((day, dayOfWeek) => {
//       const dayHours = {
//         dayOfWeek,
//         isClosed: body.has(`closed-${day}`),
//         opensAt: String(body.get(`open-${day}`) || "") || null,
//         closesAt: String(body.get(`close-${day}`) || "") || null,
//       };

//       body.delete(`closed-${day}`);
//       body.delete(`open-${day}`);
//       body.delete(`close-${day}`);

//       return dayHours;
//     });

//     body.set("hours", JSON.stringify(hours));

//     const image = body.get("image");
//     if (image instanceof File && !image.size) body.delete("image");

//     try {
//       const response = await save.mutateAsync(body);
//       const imageInput = form.elements.namedItem("image");

//       if (imageInput instanceof HTMLInputElement) imageInput.value = "";

//       toast.success(response.message);
//     } catch (error) {
//       toast.error(getErrorMessage(error));
//     }
//   }

//   if (query.isPending) return <p>Loading restaurant settings…</p>;

//   if (query.isError && !query.data) {
//     return (
//       <div role="alert">
//         {getErrorMessage(query.error)}{" "}
//         <button className="underline" onClick={() => void query.refetch()}>
//           Retry
//         </button>
//       </div>
//     );
//   }

//   return (
//     <form onSubmit={handleSubmit} className="rounded-xl bg-white p-5 shadow-sm">
//       <fieldset disabled={save.isPending} className="space-y-6">
//         <div className="grid gap-4 sm:grid-cols-2">
//           {fields.map((field) => (
//             <label key={field.name} className="grid gap-1 text-sm font-medium">
//               {field.label}
//               <input
//                 name={field.name}
//                 type={"type" in field ? field.type : "text"}
//                 defaultValue={setting?.[field.name] ?? ""}
//                 required={field.name === "name"}
//                 maxLength={field.max}
//                 className={inputClass}
//               />
//             </label>
//           ))}
//         </div>

//         <label className="grid gap-1 text-sm font-medium">
//           Restaurant description
//           <textarea
//             name="description"
//             defaultValue={setting?.description ?? ""}
//             maxLength={600}
//             rows={3}
//             className={inputClass}
//           />
//         </label>

//         {/* Hero Section Settings */}
//         <div className="space-y-4 rounded-lg border p-4">
//           <div>
//             <h3 className="font-semibold text-gray-800">
//               Hero Section Settings
//             </h3>

//             <p className="text-sm text-gray-500">
//               Manage the badge and statistics displayed on the homepage.
//             </p>
//           </div>

//           {/* Hero Badge */}
//           <label className="grid gap-1 text-sm font-medium">
//             Hero Badge Text
//             <input
//               name="heroBadge"
//               type="text"
//               defaultValue={setting?.heroBadge ?? "MADE FOR GOOD MOMENTS"}
//               maxLength={80}
//               placeholder="MADE FOR GOOD MOMENTS"
//               className={inputClass}
//             />
//           </label>

//           {/* First Stat */}
//           <div className="grid gap-3 sm:grid-cols-2">
//             <label className="grid gap-1 text-sm font-medium">
//               Stat 1 Value
//               <input
//                 name="heroStat1Value"
//                 type="text"
//                 defaultValue={setting?.heroStat1Value ?? "6"}
//                 maxLength={20}
//                 placeholder="6"
//                 className={inputClass}
//               />
//             </label>

//             <label className="grid gap-1 text-sm font-medium">
//               Stat 1 Label
//               <input
//                 name="heroStat1Label"
//                 type="text"
//                 defaultValue={setting?.heroStat1Label ?? "Ways to order"}
//                 maxLength={50}
//                 placeholder="Ways to order"
//                 className={inputClass}
//               />
//             </label>
//           </div>

//           {/* Second Stat */}
//           <div className="grid gap-3 sm:grid-cols-2">
//             <label className="grid gap-1 text-sm font-medium">
//               Stat 2 Value
//               <input
//                 name="heroStat2Value"
//                 type="text"
//                 defaultValue={setting?.heroStat2Value ?? "2"}
//                 maxLength={20}
//                 placeholder="2"
//                 className={inputClass}
//               />
//             </label>

//             <label className="grid gap-1 text-sm font-medium">
//               Stat 2 Label
//               <input
//                 name="heroStat2Label"
//                 type="text"
//                 defaultValue={setting?.heroStat2Label ?? "Kitchens"}
//                 maxLength={50}
//                 placeholder="Kitchens"
//                 className={inputClass}
//               />
//             </label>
//           </div>

//           {/* Third Stat */}
//           <div className="grid gap-3 sm:grid-cols-2">
//             <label className="grid gap-1 text-sm font-medium">
//               Stat 3 Value
//               <input
//                 name="heroStat3Value"
//                 type="text"
//                 defaultValue={setting?.heroStat3Value ?? "48 h"}
//                 maxLength={20}
//                 placeholder="48 h"
//                 className={inputClass}
//               />
//             </label>

//             <label className="grid gap-1 text-sm font-medium">
//               Stat 3 Label
//               <input
//                 name="heroStat3Label"
//                 type="text"
//                 defaultValue={setting?.heroStat3Label ?? "To plan a feast"}
//                 maxLength={50}
//                 placeholder="To plan a feast"
//                 className={inputClass}
//               />
//             </label>
//           </div>
//         </div>

//         {/* Footer Settings */}
//         <div className="space-y-3 rounded-lg border p-4">
//           <div>
//             <h3 className="font-semibold text-gray-800">Footer Settings</h3>

//             <p className="text-sm text-gray-500">
//               Manage the description displayed in the website footer.
//             </p>
//           </div>

//           <label className="grid gap-1 text-sm font-medium">
//             Footer Description
//             <textarea
//               name="footerDescription"
//               defaultValue={
//                 setting?.footerDescription ??
//                 "Restaurant meals and café favorites, cooked fresh and delivered to your door."
//               }
//               maxLength={600}
//               rows={4}
//               placeholder="Enter footer description..."
//               className={inputClass}
//             />
//           </label>
//         </div>

//         <div className="space-y-2 rounded-lg border p-4">
//           {setting?.logoUrl && (
//             <Image
//               src={setting.logoUrl}
//               alt="Current logo"
//               width={160}
//               height={60}
//               className="h-14 w-auto object-contain"
//             />
//           )}
//           <label className="grid gap-2 text-sm font-medium">
//             Restaurant logo (PNG, JPG or WebP, up to 5 MB)
//             <input
//               name="image"
//               type="file"
//               accept="image/png,image/jpeg,image/webp"
//             />
//           </label>
//         </div>

//         <fieldset className="space-y-3">
//           <legend className="mb-2 font-semibold">
//             Opening hours (Bangladesh time)
//           </legend>

//           {weekdays.map((day, index) => {
//             const hour = setting?.hours.find(
//               (item) => item.dayOfWeek === index,
//             );

//             return (
//               <div
//                 key={day}
//                 className="flex flex-wrap items-center gap-3 border-t py-2 text-sm"
//               >
//                 <span className="w-24 font-medium">{day}</span>
//                 <label className="flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name={`closed-${day}`}
//                     defaultChecked={hour?.isClosed ?? true}
//                   />
//                   Closed
//                 </label>
//                 <label>
//                   Opens{" "}
//                   <input
//                     type="time"
//                     name={`open-${day}`}
//                     defaultValue={hour?.opensAt ?? ""}
//                   />
//                 </label>
//                 <label>
//                   Closes{" "}
//                   <input
//                     type="time"
//                     name={`close-${day}`}
//                     defaultValue={hour?.closesAt ?? ""}
//                   />
//                 </label>
//               </div>
//             );
//           })}
//         </fieldset>

//         <button
//           type="submit"
//           className="rounded-full bg-[#08613f] px-5 py-2.5 font-semibold text-white disabled:opacity-50"
//         >
//           {save.isPending ? "Saving…" : "Save settings"}
//         </button>
//       </fieldset>
//     </form>
//   );
// }

"use client";

import type { FormEvent } from "react";
import Image from "next/image";
import { toast } from "sonner";

import {
  useRestaurantSetting,
  useSaveRestaurantSetting,
} from "@/hooks/restaurant-setting.hook";
import { weekdays } from "@/lib/restaurant-hours";
import { getErrorMessage } from "@/lib/utils";

const fields = [
  {
    name: "name",
    label: "Restaurant name",
    max: 100,
  },
  {
    name: "tagline",
    label: "Tagline",
    max: 120,
  },
  {
    name: "phone",
    label: "Phone (+880…)",
    max: 16,
    type: "tel",
  },
  {
    name: "whatsappNumber",
    label: "WhatsApp (+880…)",
    max: 16,
    type: "tel",
  },
  {
    name: "supportEmail",
    label: "Support email",
    max: 254,
    type: "email",
  },
  {
    name: "email",
    label: "General email",
    max: 254,
    type: "email",
  },
  {
    name: "address",
    label: "Address",
    max: 300,
  },
  {
    name: "deliveryArea",
    label: "Delivery area",
    max: 250,
  },
  {
    name: "googleMapsUrl",
    label: "Google Maps link",
    max: 500,
    type: "url",
  },
  {
    name: "facebookUrl",
    label: "Facebook link",
    max: 500,
    type: "url",
  },
] as const;

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 outline-none transition focus:border-[#08613f] focus:ring-2 focus:ring-[#08613f]/20";

const sectionClass = "space-y-4 rounded-lg border border-gray-200 p-4";

const defaultHeroValues = {
  badge: "MADE FOR GOOD MOMENTS",
  stat1Value: "6",
  stat1Label: "Ways to order",
  stat2Value: "2",
  stat2Label: "Kitchens",
  stat3Value: "48 h",
  stat3Label: "To plan a feast",
};

const defaultFooterDescription =
  "Restaurant meals and café favorites, cooked fresh and delivered to your door.";

export default function RestaurantSettingsForm() {
  const query = useRestaurantSetting();
  const save = useSaveRestaurantSetting();

  const setting = query.data?.data;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const hours = weekdays.map((day, dayOfWeek) => {
      const dayHours = {
        dayOfWeek,
        isClosed: formData.has(`closed-${day}`),
        opensAt: String(formData.get(`open-${day}`) || "") || null,
        closesAt: String(formData.get(`close-${day}`) || "") || null,
      };

      formData.delete(`closed-${day}`);
      formData.delete(`open-${day}`);
      formData.delete(`close-${day}`);

      return dayHours;
    });

    formData.set("hours", JSON.stringify(hours));

    const image = formData.get("image");

    if (image instanceof File && image.size === 0) {
      formData.delete("image");
    }

    try {
      const response = await save.mutateAsync(formData);

      const imageInput = form.elements.namedItem("image");

      if (imageInput instanceof HTMLInputElement) {
        imageInput.value = "";
      }

      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  if (query.isPending) {
    return (
      <p className="rounded-lg bg-white p-5 text-sm text-gray-500 shadow-sm">
        Loading restaurant settings…
      </p>
    );
  }

  if (query.isError && !query.data) {
    return (
      <div
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
      >
        <span>{getErrorMessage(query.error)}</span>{" "}
        <button
          type="button"
          className="font-semibold underline underline-offset-2"
          onClick={() => void query.refetch()}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl bg-white p-5 shadow-sm sm:p-6"
    >
      <fieldset
        disabled={save.isPending}
        className="space-y-6 disabled:cursor-not-allowed"
      >
        {/* Basic Restaurant Information */}
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <label
              key={field.name}
              className="grid gap-1.5 text-sm font-medium text-gray-700"
            >
              <span>{field.label}</span>

              <input
                name={field.name}
                type={"type" in field ? field.type : "text"}
                defaultValue={setting?.[field.name] ?? ""}
                required={field.name === "name"}
                maxLength={field.max}
                className={inputClass}
              />
            </label>
          ))}
        </div>

        {/* Restaurant Description */}
        <label className="grid gap-1.5 text-sm font-medium text-gray-700">
          <span>Restaurant description</span>

          <textarea
            name="description"
            defaultValue={setting?.description ?? ""}
            maxLength={600}
            rows={3}
            className={inputClass}
          />
        </label>

        {/* Hero Section Settings */}
        <section className={sectionClass}>
          <div>
            <h2 className="font-semibold text-gray-800">
              Hero Section Settings
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage the badge and statistics displayed on the homepage.
            </p>
          </div>

          {/* Hero Badge */}
          <label className="grid gap-1.5 text-sm font-medium text-gray-700">
            <span>Hero Badge Text</span>

            <input
              name="heroBadge"
              type="text"
              defaultValue={setting?.heroBadge ?? defaultHeroValues.badge}
              maxLength={80}
              placeholder={defaultHeroValues.badge}
              className={inputClass}
            />
          </label>

          {/* First Statistic */}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium text-gray-700">
              <span>Stat 1 Value</span>

              <input
                name="heroStat1Value"
                type="text"
                defaultValue={
                  setting?.heroStat1Value ?? defaultHeroValues.stat1Value
                }
                maxLength={20}
                placeholder={defaultHeroValues.stat1Value}
                className={inputClass}
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-gray-700">
              <span>Stat 1 Label</span>

              <input
                name="heroStat1Label"
                type="text"
                defaultValue={
                  setting?.heroStat1Label ?? defaultHeroValues.stat1Label
                }
                maxLength={50}
                placeholder={defaultHeroValues.stat1Label}
                className={inputClass}
              />
            </label>
          </div>

          {/* Second Statistic */}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium text-gray-700">
              <span>Stat 2 Value</span>

              <input
                name="heroStat2Value"
                type="text"
                defaultValue={
                  setting?.heroStat2Value ?? defaultHeroValues.stat2Value
                }
                maxLength={20}
                placeholder={defaultHeroValues.stat2Value}
                className={inputClass}
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-gray-700">
              <span>Stat 2 Label</span>

              <input
                name="heroStat2Label"
                type="text"
                defaultValue={
                  setting?.heroStat2Label ?? defaultHeroValues.stat2Label
                }
                maxLength={50}
                placeholder={defaultHeroValues.stat2Label}
                className={inputClass}
              />
            </label>
          </div>

          {/* Third Statistic */}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium text-gray-700">
              <span>Stat 3 Value</span>

              <input
                name="heroStat3Value"
                type="text"
                defaultValue={
                  setting?.heroStat3Value ?? defaultHeroValues.stat3Value
                }
                maxLength={20}
                placeholder={defaultHeroValues.stat3Value}
                className={inputClass}
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-gray-700">
              <span>Stat 3 Label</span>

              <input
                name="heroStat3Label"
                type="text"
                defaultValue={
                  setting?.heroStat3Label ?? defaultHeroValues.stat3Label
                }
                maxLength={50}
                placeholder={defaultHeroValues.stat3Label}
                className={inputClass}
              />
            </label>
          </div>
        </section>

        {/* Footer Settings */}
        <section className="space-y-3 rounded-lg border border-gray-200 p-4">
          <div>
            <h2 className="font-semibold text-gray-800">Footer Settings</h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage the description displayed in the website footer.
            </p>
          </div>

          <label className="grid gap-1.5 text-sm font-medium text-gray-700">
            <span>Footer Description</span>

            <textarea
              name="footerDescription"
              defaultValue={
                setting?.footerDescription ?? defaultFooterDescription
              }
              maxLength={600}
              rows={4}
              placeholder="Enter footer description..."
              className={inputClass}
            />
          </label>
        </section>

        {/* Restaurant Logo */}
        <section className="space-y-3 rounded-lg border border-gray-200 p-4">
          {setting?.logoUrl && (
            <div className="rounded-lg bg-gray-50 p-3">
              <Image
                src={setting.logoUrl}
                alt="Current restaurant logo"
                width={160}
                height={60}
                className="h-14 w-auto object-contain"
              />
            </div>
          )}

          <label className="grid gap-2 text-sm font-medium text-gray-700">
            <span>Restaurant logo (PNG, JPG or WebP, up to 5 MB)</span>

            <input
              name="image"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="block w-full cursor-pointer rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-600 file:mr-4 file:border-0 file:bg-[#08613f] file:px-4 file:py-2 file:font-medium file:text-white hover:file:bg-[#064d32]"
            />
          </label>
        </section>

        {/* Opening Hours */}
        <fieldset className="space-y-3">
          <legend className="mb-2 font-semibold text-gray-800">
            Opening hours (Bangladesh time)
          </legend>

          <div className="overflow-hidden rounded-lg border border-gray-200">
            {weekdays.map((day, index) => {
              const hour = setting?.hours.find(
                (item) => item.dayOfWeek === index,
              );

              return (
                <div
                  key={day}
                  className="flex flex-wrap items-center gap-3 border-b border-gray-200 px-3 py-3 text-sm last:border-b-0 sm:px-4"
                >
                  <span className="w-24 font-medium text-gray-700">{day}</span>

                  <label className="flex items-center gap-2 text-gray-600">
                    <input
                      type="checkbox"
                      name={`closed-${day}`}
                      defaultChecked={hour?.isClosed ?? true}
                      className="h-4 w-4 rounded border-gray-300 text-[#08613f] focus:ring-[#08613f]"
                    />
                    Closed
                  </label>

                  <label className="flex items-center gap-2 text-gray-600">
                    <span>Opens</span>

                    <input
                      type="time"
                      name={`open-${day}`}
                      defaultValue={hour?.opensAt ?? ""}
                      className="rounded-md border border-gray-200 px-2 py-1 outline-none focus:border-[#08613f] focus:ring-2 focus:ring-[#08613f]/20"
                    />
                  </label>

                  <label className="flex items-center gap-2 text-gray-600">
                    <span>Closes</span>

                    <input
                      type="time"
                      name={`close-${day}`}
                      defaultValue={hour?.closesAt ?? ""}
                      className="rounded-md border border-gray-200 px-2 py-1 outline-none focus:border-[#08613f] focus:ring-2 focus:ring-[#08613f]/20"
                    />
                  </label>
                </div>
              );
            })}
          </div>
        </fieldset>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={save.isPending}
          className="rounded-full bg-[#08613f] px-5 py-2.5 font-semibold text-white transition hover:bg-[#064d32] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {save.isPending ? "Saving…" : "Save settings"}
        </button>
      </fieldset>
    </form>
  );
}
