import { ImageResponse } from "next/og";
import { OgImageLayout } from "@/components/OgImageLayout";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <OgImageLayout
        title="Měření, studie a dokumentace pro provozy a úřady"
        subtitle="Emise · pracovní prostředí · hluk · rozptylové studie · EIA"
      />
    ),
    {
      ...size
    }
  );
}
