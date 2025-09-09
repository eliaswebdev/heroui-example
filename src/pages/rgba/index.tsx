import { Slider } from "@heroui/slider";
import { Snippet } from "@heroui/snippet";
import { useState } from "react";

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
          <div className="flex flex-row items-center gap-3 mb-5">
            <div>
              <div
                className="mt-4 w-[100px] h-[100px] bg-white border"
                style={{
                  backgroundColor: `rgba(${red}, 0, 0, ${alpha})`,
                }}
              />
              <div className="text-center mt-2">R ({red})</div>
            </div>
            <div>
              <div
                className="mt-4 w-[100px] h-[100px] bg-white border"
                style={{
                  backgroundColor: `rgba(0, ${green}, 0, ${alpha})`,
                }}
              />
              <div className="text-center mt-2">G ({green})</div>
            </div>
            <div>
              <div
                className="mt-4 w-[100px] h-[100px] bg-white border"
                style={{
                  backgroundColor: `rgba(0, 0, ${blue}, ${alpha})`,
                }}
              />
              <div className="text-center mt-2">B ({blue})</div>
            </div>
            <div>
              <div
                className="mt-4 w-[100px] h-[100px] bg-white border"
                style={{
                  backgroundColor: `${
                    rgbaToHex(`rgba(${red}, ${green}, ${blue}, ${alpha})`).hex
                  }`,
                }}
              />
              <div className="text-center mt-2">
                RGB ({red}, {green}, {blue})
              </div>
            </div>
          </div>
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
