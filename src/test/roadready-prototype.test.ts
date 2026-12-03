import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

const prototypeHtml = readFileSync(
  resolve(process.cwd(), "public/roadready-prototype.html"),
  "utf8",
);

function openPrototype() {
  return new JSDOM(prototypeHtml, {
    runScripts: "dangerously",
    pretendToBeVisual: true,
  });
}

describe("RoadReady prototype flow", () => {
  it("keeps Continue disabled until an issue is selected", () => {
    const dom = openPrototype();
    const { document } = dom.window;
    const continueButton = document.querySelector<HTMLButtonElement>("#continue-button");

    expect(continueButton?.disabled).toBe(true);
    document.querySelector<HTMLButtonElement>('[data-action="select-issue"][data-value="Flat tire"]')?.click();
    expect(document.querySelector<HTMLButtonElement>("#continue-button")?.disabled).toBe(false);
    dom.window.close();
  });

  it("requires a chosen location before moving to review", () => {
    const dom = openPrototype();
    const { document } = dom.window;

    document.querySelector<HTMLButtonElement>('[data-action="select-issue"][data-value="Flat tire"]')?.click();
    document.querySelector<HTMLButtonElement>("#continue-button")?.click();
    expect(document.querySelector("#screen-location")).not.toBeNull();
    expect(document.querySelector<HTMLButtonElement>("#continue-button")?.disabled).toBe(true);
    document.querySelector<HTMLButtonElement>('[data-action="use-simulated-location"]')?.click();
    expect(document.querySelector<HTMLButtonElement>("#continue-button")?.disabled).toBe(false);
    dom.window.close();
  });

  it("requires consent before sending a sample request", () => {
    const dom = openPrototype();
    const { document } = dom.window;

    document.querySelector<HTMLButtonElement>('[data-action="select-issue"][data-value="Flat tire"]')?.click();
    document.querySelector<HTMLButtonElement>("#continue-button")?.click();
    document.querySelector<HTMLButtonElement>('[data-action="use-simulated-location"]')?.click();
    document.querySelector<HTMLButtonElement>("#continue-button")?.click();
    expect(document.querySelector<HTMLButtonElement>("#send-request")?.disabled).toBe(true);
    document.querySelector<HTMLInputElement>("#consent-checkbox")?.click();
    expect(document.querySelector<HTMLButtonElement>("#send-request")?.disabled).toBe(false);
    dom.window.close();
  });

  it("shows an agreed total only after the example quote is accepted", async () => {
    const dom = openPrototype();
    const { document } = dom.window;

    document.querySelector<HTMLButtonElement>('[data-action="select-issue"][data-value="Flat tire"]')?.click();
    document.querySelector<HTMLButtonElement>("#continue-button")?.click();
    document.querySelector<HTMLButtonElement>('[data-action="use-simulated-location"]')?.click();
    document.querySelector<HTMLButtonElement>("#continue-button")?.click();
    document.querySelector<HTMLInputElement>("#consent-checkbox")?.click();
    document.querySelector<HTMLButtonElement>("#send-request")?.click();
    await new Promise((resolvePromise) => setTimeout(resolvePromise, 600));

    expect(document.querySelector("#screen-provider")).not.toBeNull();
    expect(document.querySelector("#agreed-total")).toBeNull();
    document.querySelector<HTMLButtonElement>('[data-action="accept-quote"]')?.click();
    expect(document.querySelector("#agreed-total")?.textContent).toContain("$89.00");
    dom.window.close();
  });
});