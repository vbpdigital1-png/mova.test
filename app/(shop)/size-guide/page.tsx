import type { Metadata } from "next";
import { ContentPage } from "@/components/content/ContentPage";

export const metadata: Metadata = { title: "Size guide" };

// TODO-confirm: real measurements from Ben. These are placeholder ranges.
const rows = [
  ["XS", "76–80", "60–64", "84–88"],
  ["S", "81–85", "65–69", "89–93"],
  ["M", "86–90", "70–74", "94–98"],
  ["L", "91–96", "75–80", "99–104"],
  ["XL", "97–102", "81–86", "105–110"],
];

export default function SizeGuidePage() {
  return (
    <ContentPage eyebrow="help" title="size guide">
      <p>Measurements are body measurements in centimetres. If you&rsquo;re between sizes, size up for comfort or down for compression.</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-[0.9375rem] text-ink">
          <thead>
            <tr className="border-b border-ink/40">
              {["size", "bust", "waist", "hips"].map((h) => (
                <th key={h} scope="col" className="label-caps py-3 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-b border-line">
                {r.map((c, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="py-3 font-medium">
                      {c}
                    </th>
                  ) : (
                    <td key={i} className="py-3 tabular-nums">
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>how to measure</h2>
      <p>Bust: around the fullest part. Waist: around the narrowest part. Hips: around the fullest part, feet together.</p>
    </ContentPage>
  );
}
