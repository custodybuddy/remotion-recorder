import assert from "node:assert/strict";
import test from "node:test";
import { formatDeviceLabel } from "../src/helpers/format-device-label";

const logiStreamCamDefault =
  "Default - Microphone (Logitech StreamCam) (046d:0893)";

const logiStreamCamCommunicationMic =
  "Communications - Microphone (Logitech StreamCam) (046d:0893)";

const hdmiMicrophone = "HDMI (2- Cam Link 4K) (0fd9:007b)";

const elgatoSoundCapture = "Line (Elgato Sound Capture)";

const gameCaptureMicrophone =
  "Game Capture HD60 X (Game Capture HD60 X) (0fd9:0082)";

const rodeNtUsbMicrophone = "Microphone (6- RODE NT-USB) (19f7:0003)";

const logitechStreamCamMicrophone =
  "Microphone (Logitech StreamCam) (046d:0893)";

const logitechStreamCamVideo = "Logitech StreamCam (046d:0893)";

const gameCaptureHD60XVideo = "Game Capture HD60 X (0fd9:0082)";

const camLink4KVideo = "Cam Link 4K (0fd9:007b)";

const logiCaptureVideo = "Logi Capture";

const lumixWebcamVideo = "LUMIX Webcam Software";

const obsVirtualCameraVideo = "OBS Virtual Camera";

const elgatoScreenLinkVideo = "Elgato Screen Link";

const p27q20Default =
  "Default - 4 - P27q-20 (AMD High Definition Audio Device)";

const communicationsSpeakers =
  "Communications - Speakers (6- RODE NT-USB) (19f7:0003)";

const realtekDigitalOutput = "Realtek Digital Output (Realtek(R) Audio)";

const speakersRodeNtUsb = "Speakers (6- RODE NT-USB) (19f7:0003)";

test("Test for logiStreamCamDefault", () => {
  assert.equal(formatDeviceLabel(logiStreamCamDefault), "Logitech StreamCam");
});

test("Test for logiStreamCamCommunicationMic", () => {
  assert.equal(
    formatDeviceLabel(logiStreamCamCommunicationMic),
    "Logitech StreamCam",
  );
});

test("Test for HDMI Microphone", () => {
  assert.equal(formatDeviceLabel(hdmiMicrophone), "Cam Link 4K");
});

test("Test for Line Microphone", () => {
  assert.equal(formatDeviceLabel(elgatoSoundCapture), "Elgato Sound Capture");
});

test("Test for Game Capture HD60 X Microphone", () => {
  assert.equal(
    formatDeviceLabel(gameCaptureMicrophone),
    "Game Capture HD60 X",
  );
});

test("Test for RODE NT-USB Microphone", () => {
  assert.equal(formatDeviceLabel(rodeNtUsbMicrophone), "RODE NT-USB");
});

test("Test for Logitech StreamCam Microphone", () => {
  assert.equal(
    formatDeviceLabel(logitechStreamCamMicrophone),
    "Logitech StreamCam",
  );
});

test("Test for Logitech StreamCam Video", () => {
  assert.equal(
    formatDeviceLabel(logitechStreamCamVideo),
    "Logitech StreamCam",
  );
});

test("Test for Game Capture HD60 X Video", () => {
  assert.equal(
    formatDeviceLabel(gameCaptureHD60XVideo),
    "Game Capture HD60 X",
  );
});

test("Test for Cam Link 4K Video", () => {
  assert.equal(formatDeviceLabel(camLink4KVideo), "Cam Link 4K");
});

test("Test for Logi Capture Video", () => {
  assert.equal(formatDeviceLabel(logiCaptureVideo), "Logi Capture");
});

test("Test for LUMIX Webcam Video", () => {
  assert.equal(formatDeviceLabel(lumixWebcamVideo), "LUMIX Webcam Software");
});

test("Test for OBS Virtual Camera Video", () => {
  assert.equal(
    formatDeviceLabel(obsVirtualCameraVideo),
    "OBS Virtual Camera",
  );
});

test("Test for Elgato Screen Link Video", () => {
  assert.equal(
    formatDeviceLabel(elgatoScreenLinkVideo),
    "Elgato Screen Link",
  );
});

test("Test for Default Audio Output", () => {
  assert.equal(
    formatDeviceLabel(p27q20Default),
    "AMD High Definition Audio Device",
  );
});

test("Test for Communications Speakers", () => {
  assert.equal(formatDeviceLabel(communicationsSpeakers), "RODE NT-USB");
});

test("Test for Realtek Digital Output", () => {
  assert.equal(formatDeviceLabel(realtekDigitalOutput), "Realtek(R) Audio");
});

test("Test for Speakers RODE NT-USB", () => {
  assert.equal(formatDeviceLabel(speakersRodeNtUsb), "RODE NT-USB");
});
