---
layout: post
title: "jetson stuff"
description: "An 8 GB Jetson Orin Nano Super: hardware bring-up, a 25 ms TensorRT model server, a JetPack 7.2.2 upgrade and local LLMs."
---

an 8 GB Jetson Orin Nano Super on my desk. it’s been a camera and sensor bench, a TensorRT inference box for a comma 4, a desk clock, and now a JetPack 7.2.2 box for local LLMs.

[source + setup](https://github.com/loganhutcheson/jetson-lab)

<p><a href="{{ '/assets/images/jetson/irl_setup.jpg' | relative_url }}" aria-label="Full image: Jetson Orin Nano with CSI camera and I2C OLED display"><img src="{{ '/assets/images/jetson/irl_setup.webp' | relative_url }}" width="800" height="1067" style="max-width:440px;width:100%;height:auto;border-radius:6px;display:block;margin:24px 0" alt="Jetson Orin Nano with CSI camera and I2C OLED display"></a></p>

## JetPack 7.2.2 OTA & local Qwen3.5-9B (current)

- built NVIDIA’s R36.5 → R39.2.2 image OTA and dual-slot bootloader payloads inside a privileged amd64 OrbStack Docker container on my Mac, then flashed both bootloader slots over Tailscale without pulling the NVMe.
- compiled upstream `llama.cpp` directly on the board (Ubuntu 24.04.5, kernel `6.8.12-tegra`, CUDA `13.2`, SM 8.7) and benchmarked Unsloth’s **Qwen3.5-9B** (4K context, 33/33 layers offloaded, Flash Attention, direct loading to avoid swap): **12.77 tok/s** with `IQ4_XS` (`0.47s` TTFT, `1.13 GiB` RAM headroom) vs. `11.56 tok/s` with `Q4_K_M`.
- running as a boot-enabled `systemd` user service with idle sleep, exposed privately as a browser chat over Tailscale.

## real-time TensorRT inference (`JetLink` + comma 4)

- deployed the open-source JetLink server (Dockerized `jetlink-server` systemd service) with a TensorRT `Orin-sm87` engine for Cinque Terre Model V2 (`CTMV2`), listening on a static address for a direct gigabit Ethernet link to the comma 4.
- benchmarked **24.7 ms mean / 24.99 ms p99** at 20 Hz (0/110 frames over the 50 ms budget) with ~4-second preload recovery on reboot. this was a bench test with the client on the Jetson itself; I haven’t tested it in the car. parked and backed up to a Raspberry Pi before the JetPack 7 OTA.

## Panini case OLED clock

- a 128×64 I²C OLED (`i2c-7 @ 0x3c`) showing a 12-hour clock, started by systemd at boot.
- the clock now waits for NTP sync (`timedatectl NTPSynchronized=yes`); cold boots used to start it at `1969-12-31` and freeze the display.

## where it started — the posture prototype

- dual IMX219 CSI cameras through Argus/GStreamer, I²C IMU + OLED, GPIO buzzer, a C++20 bounded-queue sensor runtime, and Python YOLO pose inference.
- the posture classifier didn’t work well, so I retired it. the Linux bring-up it needed (device-tree overlays, bus numbering, pinmux, systemd) made everything after it faster.

<p><a href="{{ '/assets/images/jetson/posture-overlay.jpg' | relative_url }}" aria-label="Full image: Privacy-blurred YOLO detection overlay from the retired CSI camera prototype"><img src="{{ '/assets/images/jetson/posture-overlay.webp' | relative_url }}" width="800" height="450" style="max-width:600px;width:100%;height:auto;border-radius:6px;display:block;margin:20px 0" alt="Privacy-blurred YOLO detection overlay from the retired CSI camera prototype"></a></p>
