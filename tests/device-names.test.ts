import assert from "node:assert/strict";
import test from "node:test";
import { formatDeviceLabel } from "../src/helpers/format-device-label";

test("remove usb identifier ", () => {
  assert.equal(
    formatDeviceLabel("FaceTime HD Camera (1C1C:B782)"),
    "FaceTime HD Camera",
  );
});

test("remove Speaker tag ", () => {
  assert.equal(
    formatDeviceLabel("6- RODE NT-USB (19f7:0003)"),
    "RODE NT-USB",
  );
});

test("remove (Built-in) ", () => {
  assert.equal(
    formatDeviceLabel("Default - MacBook Pro Microphone (Built-in)"),
    "Default - MacBook Pro Microphone",
  );
});

test("remove (Virtual) ", () => {
  assert.equal(
    formatDeviceLabel("Microsoft Teams Audio Device (Virtual)"),
    "Microsoft Teams Audio Device",
  );
});

test("Simple label should stay unaffected ", () => {
  assert.equal(
    formatDeviceLabel("LUMIX Webcam Software"),
    "LUMIX Webcam Software",
  );
});

test("Linkbuds S test ", () => {
  assert.equal(formatDeviceLabel("LinkBuds S (Bluetooth)"), "LinkBuds S");
});

test("OBS Virtual Camera test", () => {
  assert.equal(
    formatDeviceLabel("OBS Virtual Camera (m-de:vice)"),
    "OBS Virtual Camera",
  );
});
