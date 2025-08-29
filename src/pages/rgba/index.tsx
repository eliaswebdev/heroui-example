import { useState } from "react";
import { Slider } from "@heroui/slider";
import { Snippet } from "@heroui/snippet";

import { rgbaToHex } from "./rgbaToHex";

import { title } from "@/components/primitives";
import DefaultLayout from "@/layouts/default";

export default function DocsPage() {
  const [red, setRed] = useState(0);
  const [green, setGreen] = useState(0);
  const [blue, setBlue] = useState(0);
  const [alpha, setAlpha] = useState(1);

  return (
    <DefaultLayout>
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-lg text-center justify-center">
          <h1 className={title()}>RGBA Color</h1>
          <div
            className="mt-4 w-[255px] h-[255px] bg-white mb-5 border"
            style={{
              backgroundColor: `rgba(${red}, ${green}, ${blue}, ${alpha})`,
            }}
          />
          <Snippet className="mb-10" size="lg" symbol={false}>
            {rgbaToHex(`rgba(${red}, ${green}, ${blue}, ${alpha})`).hex}
          </Snippet>
          <div className="space-y-4">
            <Slider
              className="max-w-md"
              color="danger"
              defaultValue={0}
              label="Red"
              maxValue={255}
              minValue={0}
              value={[red]}
              onChange={(value) => {
                const [v] = Array.isArray(value) ? value : [value];

                setRed(v);
              }}
            />
            <Slider
              className="max-w-md"
              color="success"
              defaultValue={0}
              label="Green"
              maxValue={255}
              minValue={0}
              value={[green]}
              onChange={(value) => {
                const [v] = Array.isArray(value) ? value : [value];

                setGreen(v);
              }}
            />
            <Slider
              className="max-w-md"
              color="primary"
              defaultValue={0}
              label="Blue"
              maxValue={255}
              minValue={0}
              value={[blue]}
              onChange={(value) => {
                const [v] = Array.isArray(value) ? value : [value];

                setBlue(v);
              }}
            />
            <Slider
              className="max-w-md"
              color="foreground"
              defaultValue={0}
              label="Alpha"
              maxValue={1}
              minValue={0}
              showSteps={true}
              size="lg"
              step={0.1}
              value={[alpha]}
              onChange={(value) => {
                const [v] = Array.isArray(value) ? value : [value];

                setAlpha(v);
              }}
            />
          </div>
        </div>
      </section>
    </DefaultLayout>
  );
}
